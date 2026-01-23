import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { sql, withTransaction } from "@/server/db";
import { generateId } from "@/server/db";
import { z } from "zod";

// 그룹 생성 스키마
const createGroupSchema = z.object({
  name: z.string().min(1).max(50),
});

// GET /api/groups - 내 그룹 목록 조회
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 내가 속한 그룹 조회
    const { rows } = await sql`
      SELECT
        fg.id,
        fg.name,
        fg.owner_user_id,
        fg.created_at,
        (
          SELECT COUNT(*)
          FROM group_members gm2
          WHERE gm2.group_id = fg.id AND gm2.left_at IS NULL
        ) as member_count
      FROM family_groups fg
      JOIN group_members gm ON fg.id = gm.group_id
      WHERE gm.user_id = ${session.user.id} AND gm.left_at IS NULL
      ORDER BY fg.created_at DESC
    `;

    // 각 그룹의 멤버 정보 조회
    const groupsWithMembers = await Promise.all(
      rows.map(async (group) => {
        const { rows: members } = await sql`
          SELECT
            gm.id as member_id,
            gm.user_id,
            p.nickname,
            (gm.user_id = ${session.user.id}) as is_me,
            (
              SELECT COUNT(*)
              FROM medication_shares ms
              JOIN medications m ON ms.medication_id = m.id
              WHERE ms.shared_to_member_id = gm.id
                AND ms.revoked_at IS NULL
                AND m.owner_user_id = gm.user_id
            ) as shared_meds_count
          FROM group_members gm
          LEFT JOIN profiles p ON gm.user_id = p.user_id
          WHERE gm.group_id = ${group.id} AND gm.left_at IS NULL
        `;

        return {
          ...group,
          isOwner: group.owner_user_id === session.user.id,
          members: members.map((m) => ({
            id: m.member_id,
            userId: m.user_id,
            nickname: m.nickname || "알 수 없음",
            isMe: m.is_me,
            sharedMedsCount: Number(m.shared_meds_count || 0),
          })),
        };
      })
    );

    return NextResponse.json({ groups: groupsWithMembers });
  } catch (error) {
    console.error("GET /api/groups error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// POST /api/groups - 그룹 생성
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = createGroupSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 422 }
      );
    }

    const { name } = parsed.data;

    const group = await withTransaction(async (client) => {
      const groupId = generateId();
      const memberId = generateId();

      // 그룹 생성
      const { rows } = await client.sql`
        INSERT INTO family_groups (id, name, owner_user_id)
        VALUES (${groupId}, ${name}, ${session.user.id})
        RETURNING id, name, created_at
      `;

      // 생성자를 첫 번째 멤버로 추가
      await client.sql`
        INSERT INTO group_members (id, group_id, user_id)
        VALUES (${memberId}, ${groupId}, ${session.user.id})
      `;

      return rows[0];
    });

    return NextResponse.json({ group }, { status: 201 });
  } catch (error) {
    console.error("POST /api/groups error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
