/**
 * NextAuth.js 커스텀 어댑터 (Vercel Postgres용)
 *
 * @vercel/postgres를 사용하여 next-auth의 세션/계정 데이터를 관리합니다.
 */

import { sql } from "@vercel/postgres";
import type { Adapter, AdapterAccount, AdapterSession, AdapterUser, VerificationToken } from "next-auth/adapters";
import { generateId } from "@/server/db";

export function VercelPostgresAdapter(): Adapter {
  return {
    async createUser(user: Omit<AdapterUser, "id">) {
      const id = generateId();
      const { rows } = await sql<DbUser>`
        INSERT INTO users (id, email, email_verified)
        VALUES (${id}, ${user.email}, ${user.emailVerified?.toISOString() ?? null})
        RETURNING id, email, email_verified
      `;
      return mapUser(rows[0]);
    },

    async getUser(id: string) {
      const { rows } = await sql<DbUser>`
        SELECT id, email, email_verified FROM users WHERE id = ${id}
      `;
      return rows[0] ? mapUser(rows[0]) : null;
    },

    async getUserByEmail(email: string) {
      const { rows } = await sql<DbUser>`
        SELECT id, email, email_verified FROM users WHERE email = ${email}
      `;
      return rows[0] ? mapUser(rows[0]) : null;
    },

    async getUserByAccount({ providerAccountId, provider }: { providerAccountId: string; provider: string }) {
      const { rows } = await sql<DbUser>`
        SELECT u.id, u.email, u.email_verified
        FROM users u
        JOIN accounts a ON u.id = a.user_id
        WHERE a.provider = ${provider} AND a.provider_account_id = ${providerAccountId}
      `;
      return rows[0] ? mapUser(rows[0]) : null;
    },

    async updateUser(user: Partial<AdapterUser> & Pick<AdapterUser, "id">) {
      const { rows } = await sql<DbUser>`
        UPDATE users
        SET email = COALESCE(${user.email ?? null}, email),
            email_verified = COALESCE(${user.emailVerified?.toISOString() ?? null}, email_verified),
            updated_at = NOW()
        WHERE id = ${user.id}
        RETURNING id, email, email_verified
      `;
      return mapUser(rows[0]);
    },

    async deleteUser(userId: string) {
      await sql`DELETE FROM users WHERE id = ${userId}`;
    },

    async linkAccount(account: AdapterAccount) {
      const id = generateId();
      await sql`
        INSERT INTO accounts (
          id, user_id, type, provider, provider_account_id,
          refresh_token, access_token, expires_at, token_type, scope, id_token, session_state
        ) VALUES (
          ${id}, ${account.userId}, ${account.type}, ${account.provider}, ${account.providerAccountId},
          ${account.refresh_token ?? null}, ${account.access_token ?? null}, ${account.expires_at ?? null},
          ${account.token_type ?? null}, ${account.scope ?? null}, ${account.id_token ?? null}, ${account.session_state ?? null}
        )
      `;
      return account;
    },

    async unlinkAccount({ providerAccountId, provider }: { providerAccountId: string; provider: string }) {
      await sql`
        DELETE FROM accounts
        WHERE provider = ${provider} AND provider_account_id = ${providerAccountId}
      `;
    },

    async createSession(session: { sessionToken: string; userId: string; expires: Date }) {
      const id = generateId();
      const { rows } = await sql<DbSession>`
        INSERT INTO sessions (id, session_token, user_id, expires)
        VALUES (${id}, ${session.sessionToken}, ${session.userId}, ${session.expires.toISOString()})
        RETURNING session_token, user_id, expires
      `;
      return mapSession(rows[0]);
    },

    async getSessionAndUser(sessionToken: string) {
      const { rows } = await sql<DbSessionWithUser>`
        SELECT
          s.session_token, s.user_id, s.expires,
          u.id as u_id, u.email as u_email, u.email_verified as u_email_verified
        FROM sessions s
        JOIN users u ON s.user_id = u.id
        WHERE s.session_token = ${sessionToken}
      `;

      if (!rows[0]) return null;

      const row = rows[0];
      return {
        session: mapSession({
          session_token: row.session_token,
          user_id: row.user_id,
          expires: row.expires,
        }),
        user: mapUser({
          id: row.u_id,
          email: row.u_email,
          email_verified: row.u_email_verified,
        }),
      };
    },

    async updateSession(session: Partial<AdapterSession> & Pick<AdapterSession, "sessionToken">) {
      const { rows } = await sql<DbSession>`
        UPDATE sessions
        SET expires = COALESCE(${session.expires?.toISOString() ?? null}, expires),
            user_id = COALESCE(${session.userId ?? null}, user_id)
        WHERE session_token = ${session.sessionToken}
        RETURNING session_token, user_id, expires
      `;
      return rows[0] ? mapSession(rows[0]) : null;
    },

    async deleteSession(sessionToken: string) {
      await sql`DELETE FROM sessions WHERE session_token = ${sessionToken}`;
    },

    async createVerificationToken(token: VerificationToken) {
      const { rows } = await sql<DbVerificationToken>`
        INSERT INTO verification_tokens (identifier, token, expires)
        VALUES (${token.identifier}, ${token.token}, ${token.expires.toISOString()})
        RETURNING identifier, token, expires
      `;
      return mapVerificationToken(rows[0]);
    },

    async useVerificationToken({ identifier, token }: { identifier: string; token: string }) {
      const { rows } = await sql<DbVerificationToken>`
        DELETE FROM verification_tokens
        WHERE identifier = ${identifier} AND token = ${token}
        RETURNING identifier, token, expires
      `;
      return rows[0] ? mapVerificationToken(rows[0]) : null;
    },
  };
}

// ============================================
// DB Row Types
// ============================================

interface DbUser {
  id: string;
  email: string;
  email_verified: string | null;
}

interface DbSession {
  session_token: string;
  user_id: string;
  expires: string;
}

interface DbSessionWithUser extends DbSession {
  u_id: string;
  u_email: string;
  u_email_verified: string | null;
}

interface DbVerificationToken {
  identifier: string;
  token: string;
  expires: string;
}

// ============================================
// Mappers
// ============================================

function mapUser(row: DbUser): AdapterUser {
  return {
    id: row.id,
    email: row.email,
    emailVerified: row.email_verified ? new Date(row.email_verified) : null,
  };
}

function mapSession(row: DbSession): AdapterSession {
  return {
    sessionToken: row.session_token,
    userId: row.user_id,
    expires: new Date(row.expires),
  };
}

function mapVerificationToken(row: DbVerificationToken): VerificationToken {
  return {
    identifier: row.identifier,
    token: row.token,
    expires: new Date(row.expires),
  };
}
