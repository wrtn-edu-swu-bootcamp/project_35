import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { sql } from "@/server/db";
import { z } from "zod";

// Quick Check 요청 스키마
const quickCheckSchema = z.object({
  input: z.object({
    type: z.enum(["OFFICIAL_QUERY", "USER_INPUT"]),
    query: z.string().min(1),
  }),
  scope: z.enum(["ME_ONLY", "ME_AND_SHARED_FAMILY"]).default("ME_AND_SHARED_FAMILY"),
});

type ResultState = "WARN" | "OK" | "UNKNOWN";

interface QuickCheckResult {
  state: ResultState;
  reasons: {
    duplicateIngredients: string[];
    interactionHits: {
      severity: string;
      ingredients: string[];
      evidenceSource: string;
      note: string | null;
    }[];
    unknownReasons: string[];
  };
  comparedMeds: string[];
  askPharmacistMessage: string;
  dataFootnote: string;
}

// POST /api/quick-check - 비교 분석 실행
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const body = await request.json();
    const parsed = quickCheckSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 422 }
      );
    }

    const { input, scope } = parsed.data;

    // 입력 약 정보 조회
    let inputDrugIngredients: string[] = [];
    let inputDrugName = input.query;
    let isInputUnknown = false;

    if (input.type === "OFFICIAL_QUERY") {
      // 공식 데이터에서 약 검색
      const { rows: drugRows } = await sql`
        SELECT dc.id, dc.name
        FROM drug_catalog dc
        WHERE LOWER(dc.name) LIKE ${`%${input.query.toLowerCase()}%`}
        LIMIT 1
      `;

      if (drugRows.length > 0) {
        inputDrugName = drugRows[0].name;
        // 성분 조회
        const { rows: ingRows } = await sql`
          SELECT i.name, i.normalized_key
          FROM drug_catalog_ingredients dci
          JOIN ingredients i ON dci.ingredient_id = i.id
          WHERE dci.drug_catalog_id = ${drugRows[0].id}
        `;
        inputDrugIngredients = ingRows.map((r) => r.normalized_key);
      } else {
        isInputUnknown = true;
      }
    } else {
      // 사용자 입력
      isInputUnknown = true;
    }

    // 비교 대상 약 목록 조회
    let comparedMeds: { name: string; ingredients: string[] }[] = [];

    if (session?.user?.id) {
      // 내 약 조회
      const { rows: myMeds } = await sql`
        SELECT m.display_name, m.drug_catalog_id
        FROM medications m
        WHERE m.owner_user_id = ${session.user.id}
      `;

      for (const med of myMeds) {
        if (med.drug_catalog_id) {
          const { rows: ingRows } = await sql`
            SELECT i.normalized_key
            FROM drug_catalog_ingredients dci
            JOIN ingredients i ON dci.ingredient_id = i.id
            WHERE dci.drug_catalog_id = ${med.drug_catalog_id}
          `;
          comparedMeds.push({
            name: med.display_name,
            ingredients: ingRows.map((r) => r.normalized_key),
          });
        } else {
          comparedMeds.push({ name: med.display_name, ingredients: [] });
        }
      }

      // 가족 공유 약 조회 (scope가 ME_AND_SHARED_FAMILY인 경우)
      if (scope === "ME_AND_SHARED_FAMILY") {
        const { rows: sharedMeds } = await sql`
          SELECT DISTINCT m.display_name, m.drug_catalog_id
          FROM medications m
          JOIN medication_shares ms ON m.id = ms.medication_id
          JOIN group_members gm ON ms.shared_to_member_id = gm.id
          WHERE gm.user_id = ${session.user.id}
            AND ms.revoked_at IS NULL
            AND gm.left_at IS NULL
        `;

        for (const med of sharedMeds) {
          if (med.drug_catalog_id) {
            const { rows: ingRows } = await sql`
              SELECT i.normalized_key
              FROM drug_catalog_ingredients dci
              JOIN ingredients i ON dci.ingredient_id = i.id
              WHERE dci.drug_catalog_id = ${med.drug_catalog_id}
            `;
            comparedMeds.push({
              name: med.display_name,
              ingredients: ingRows.map((r) => r.normalized_key),
            });
          } else {
            comparedMeds.push({ name: med.display_name, ingredients: [] });
          }
        }
      }
    }

    // 결과 분석
    const result: QuickCheckResult = {
      state: "OK",
      reasons: {
        duplicateIngredients: [],
        interactionHits: [],
        unknownReasons: [],
      },
      comparedMeds: comparedMeds.map((m) => m.name),
      askPharmacistMessage: "",
      dataFootnote: "본 서비스는 의료 조언이 아닌 참고 정보이며, 복용/구매 전 약사·의사와 상담하세요.",
    };

    // 입력 약이 확인불가인 경우
    if (isInputUnknown) {
      result.state = "UNKNOWN";
      result.reasons.unknownReasons.push("데이터 미포함 또는 사용자 입력");
    } else {
      // 중복 성분 체크
      const allComparedIngredients = comparedMeds.flatMap((m) => m.ingredients);
      const duplicates = inputDrugIngredients.filter((ing) =>
        allComparedIngredients.includes(ing)
      );

      if (duplicates.length > 0) {
        result.state = "WARN";
        result.reasons.duplicateIngredients = duplicates;
      }

      // 상호작용 규칙 체크
      if (allComparedIngredients.length > 0) {
        for (const inputIng of inputDrugIngredients) {
          for (const comparedIng of allComparedIngredients) {
            const { rows: interactions } = await sql`
              SELECT ir.severity, ir.evidence_source, ir.note, ia.name as ing_a, ib.name as ing_b
              FROM interaction_rules ir
              JOIN ingredients ia ON ir.ingredient_a_id = ia.id
              JOIN ingredients ib ON ir.ingredient_b_id = ib.id
              WHERE ir.active = true
                AND (
                  (ia.normalized_key = ${inputIng} AND ib.normalized_key = ${comparedIng})
                  OR
                  (ib.normalized_key = ${inputIng} AND ia.normalized_key = ${comparedIng})
                )
            `;

            for (const hit of interactions) {
              result.state = "WARN";
              // 중복 방지
              const exists = result.reasons.interactionHits.some(
                (h) =>
                  h.ingredients.sort().join(",") ===
                  [hit.ing_a, hit.ing_b].sort().join(",")
              );
              if (!exists) {
                result.reasons.interactionHits.push({
                  severity: hit.severity,
                  ingredients: [hit.ing_a, hit.ing_b],
                  evidenceSource: hit.evidence_source,
                  note: hit.note,
                });
              }
            }
          }
        }
      }
    }

    // 약사에게 질문하기 메시지 생성
    if (comparedMeds.length > 0) {
      result.askPharmacistMessage = `현재 ${comparedMeds
        .slice(0, 3)
        .map((m) => m.name)
        .join(", ")} 약을 복용 중인데, ${inputDrugName}과 같이 복용해도 되는지 확인 부탁드려요.`;

      if (result.reasons.duplicateIngredients.length > 0) {
        result.askPharmacistMessage += ` 겹칠 수 있는 성분이 ${result.reasons.duplicateIngredients.join(
          ", "
        )}인데, 중복 복용 위험이 있나요?`;
      }
    } else {
      result.askPharmacistMessage = `${inputDrugName} 복용해도 되는지 확인 부탁드려요.`;
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("POST /api/quick-check error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
