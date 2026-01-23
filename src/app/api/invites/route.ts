import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { sql } from "@/server/db";
import { generateId } from "@/server/db";
import { z } from "zod";
import { createHash, randomBytes } from "crypto";

// 초대 생성 스키마
const createInviteSchema = z.object({
  groupId: z.string(),
});

// 초대 수락 스키마
const acceptInviteSchema = z.object({
  code: z.string(),
});

// 토큰 해시 생성
function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

// POST /api/invites - 초대 생성
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = createInviteSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 422 }
      );
    }

    const { groupId } = parsed.data;

    // 그룹 소유자인지 확인
    const { rows: groupRows } = await sql`
      SELECT id FROM family_groups
      WHERE id = ${groupId} AND owner_user_id = ${session.user.id}
    `;

    if (groupRows.length === 0) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // 기존 유효한 초대 만료 처리
    await sql`
      UPDATE invites
      SET revoked_at = NOW()
      WHERE group_id = ${groupId} AND revoked_at IS NULL AND expires_at > NOW()
    `;

    // 새 초대 생성
    const id = generateId();
    const token = randomBytes(4).toString("hex").toUpperCase(); // 8자리 코드
    const tokenHash = hashToken(token);
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24시간

    await sql`
      INSERT INTO invites (id, group_id, created_by_user_id, token_hash, expires_at)
      VALUES (${id}, ${groupId}, ${session.user.id}, ${tokenHash}, ${expiresAt.toISOString()})
    `;

    // 코드 포맷팅 (XXXX-XXXX)
    const formattedCode = `${token.slice(0, 4)}-${token.slice(4)}`;

    return NextResponse.json(
      {
        invite: {
          code: formattedCode,
          expiresAt: expiresAt.toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/invites error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
