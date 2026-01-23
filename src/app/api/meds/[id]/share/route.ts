import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../auth/[...nextauth]/route";
import { sql, withTransaction } from "@/server/db";
import { generateId } from "@/server/db";
import { z } from "zod";

// 공유 설정 스키마
const shareSchema = z.object({
  memberIds: z.array(z.string()),
});

// POST /api/meds/[id]/share - 공유 설정 업데이트
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    const { id: medId } = await params;

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = shareSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 422 }
      );
    }

    const { memberIds } = parsed.data;

    // 본인 약인지 확인
    const { rows: medRows } = await sql`
      SELECT id FROM medications
      WHERE id = ${medId} AND owner_user_id = ${session.user.id}
    `;

    if (medRows.length === 0) {
      return NextResponse.json({ error: "Not Found" }, { status: 404 });
    }

    await withTransaction(async (client) => {
      // 기존 공유 모두 철회
      await client.sql`
        UPDATE medication_shares
        SET revoked_at = NOW()
        WHERE medication_id = ${medId} AND revoked_at IS NULL
      `;

      // 새로운 공유 생성
      for (const memberId of memberIds) {
        const shareId = generateId();
        await client.sql`
          INSERT INTO medication_shares (id, medication_id, shared_to_member_id)
          VALUES (${shareId}, ${medId}, ${memberId})
          ON CONFLICT (medication_id, shared_to_member_id)
          DO UPDATE SET revoked_at = NULL, created_at = NOW()
        `;
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("POST /api/meds/[id]/share error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
