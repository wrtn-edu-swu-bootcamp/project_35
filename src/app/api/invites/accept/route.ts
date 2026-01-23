import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { sql } from "@/server/db";
import { generateId } from "@/server/db";
import { z } from "zod";
import { createHash } from "crypto";

// 초대 수락 스키마
const acceptInviteSchema = z.object({
  code: z.string().min(1),
});

// 토큰 해시 생성
function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

// POST /api/invites/accept - 초대 수락
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = acceptInviteSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 422 }
      );
    }

    const { code } = parsed.data;

    // 코드에서 하이픈 제거하고 해시
    const normalizedCode = code.replace(/-/g, "").toUpperCase();
    const tokenHash = hashToken(normalizedCode);

    // 유효한 초대 찾기
    const { rows: inviteRows } = await sql`
      SELECT i.id, i.group_id, fg.name as group_name
      FROM invites i
      JOIN family_groups fg ON i.group_id = fg.id
      WHERE i.token_hash = ${tokenHash}
        AND i.revoked_at IS NULL
        AND i.expires_at > NOW()
    `;

    if (inviteRows.length === 0) {
      return NextResponse.json(
        { error: "Invalid or expired invite code" },
        { status: 404 }
      );
    }

    const invite = inviteRows[0];

    // 이미 그룹 멤버인지 확인
    const { rows: existingMember } = await sql`
      SELECT id FROM group_members
      WHERE group_id = ${invite.group_id} AND user_id = ${session.user.id} AND left_at IS NULL
    `;

    if (existingMember.length > 0) {
      return NextResponse.json(
        { error: "Already a member of this group" },
        { status: 409 }
      );
    }

    // 멤버 추가
    const memberId = generateId();
    await sql`
      INSERT INTO group_members (id, group_id, user_id)
      VALUES (${memberId}, ${invite.group_id}, ${session.user.id})
    `;

    return NextResponse.json({
      success: true,
      group: {
        id: invite.group_id,
        name: invite.group_name,
      },
    });
  } catch (error) {
    console.error("POST /api/invites/accept error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
