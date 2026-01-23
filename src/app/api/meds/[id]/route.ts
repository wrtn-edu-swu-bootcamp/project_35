import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { sql } from "@/server/db";

// GET /api/meds/[id] - 약 상세 조회
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    const { id } = await params;

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 본인 약인지 확인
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
        dc.source_name,
        dc.source_updated_at
      FROM medications m
      LEFT JOIN drug_catalog dc ON m.drug_catalog_id = dc.id
      WHERE m.id = ${id} AND m.owner_user_id = ${session.user.id}
    `;

    if (rows.length === 0) {
      return NextResponse.json({ error: "Not Found" }, { status: 404 });
    }

    const med = rows[0];

    // 성분 정보 조회
    let ingredients: { name: string; amount: string | null }[] = [];
    if (med.drug_catalog_id) {
      const { rows: ingRows } = await sql`
        SELECT i.name, dci.amount_text
        FROM drug_catalog_ingredients dci
        JOIN ingredients i ON dci.ingredient_id = i.id
        WHERE dci.drug_catalog_id = ${med.drug_catalog_id}
      `;
      ingredients = ingRows.map((r) => ({
        name: r.name,
        amount: r.amount_text,
      }));
    }

    // 공유 정보 조회
    const { rows: shareRows } = await sql`
      SELECT gm.user_id, p.nickname
      FROM medication_shares ms
      JOIN group_members gm ON ms.shared_to_member_id = gm.id
      LEFT JOIN profiles p ON gm.user_id = p.user_id
      WHERE ms.medication_id = ${id} AND ms.revoked_at IS NULL
    `;

    return NextResponse.json({
      med: {
        ...med,
        ingredients,
        sharedTo: shareRows.map((r) => ({
          userId: r.user_id,
          nickname: r.nickname || "알 수 없음",
        })),
      },
    });
  } catch (error) {
    console.error("GET /api/meds/[id] error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// DELETE /api/meds/[id] - 약 삭제
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    const { id } = await params;

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 본인 약인지 확인 후 삭제
    const { rowCount } = await sql`
      DELETE FROM medications
      WHERE id = ${id} AND owner_user_id = ${session.user.id}
    `;

    if (rowCount === 0) {
      return NextResponse.json({ error: "Not Found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/meds/[id] error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
