import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { sql } from "@/server/db";
import { generateId } from "@/server/db";
import { z } from "zod";

// 약 등록 스키마
const createMedSchema = z.object({
  type: z.enum(["OFFICIAL_QUERY", "USER_INPUT"]),
  displayName: z.string().min(1),
  drugCatalogId: z.string().optional(),
  ingredientsText: z.string().optional(),
});

// GET /api/meds - 내 약 목록 조회
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { rows } = await sql`
      SELECT
        m.id,
        m.display_name,
        m.source,
        m.drug_catalog_id,
        m.user_input_ingredients_text,
        m.created_at,
        m.updated_at,
        dc.name as catalog_name,
        dc.source_updated_at
      FROM medications m
      LEFT JOIN drug_catalog dc ON m.drug_catalog_id = dc.id
      WHERE m.owner_user_id = ${session.user.id}
      ORDER BY m.created_at DESC
    `;

    // 공유 상태 조회
    const medsWithSharing = await Promise.all(
      rows.map(async (med) => {
        const { rows: shares } = await sql`
          SELECT COUNT(*) as count
          FROM medication_shares
          WHERE medication_id = ${med.id} AND revoked_at IS NULL
        `;
        return {
          ...med,
          isShared: Number(shares[0]?.count || 0) > 0,
        };
      })
    );

    return NextResponse.json({ meds: medsWithSharing });
  } catch (error) {
    console.error("GET /api/meds error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// POST /api/meds - 약 등록
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = createMedSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 422 }
      );
    }

    const { type, displayName, drugCatalogId, ingredientsText } = parsed.data;
    const id = generateId();
    const source = type === "OFFICIAL_QUERY" ? "OFFICIAL_API" : "USER_INPUT";

    const { rows } = await sql`
      INSERT INTO medications (id, owner_user_id, display_name, source, drug_catalog_id, user_input_ingredients_text)
      VALUES (${id}, ${session.user.id}, ${displayName}, ${source}, ${drugCatalogId || null}, ${ingredientsText || null})
      RETURNING id, display_name, source, created_at
    `;

    return NextResponse.json({ med: rows[0] }, { status: 201 });
  } catch (error) {
    console.error("POST /api/meds error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
