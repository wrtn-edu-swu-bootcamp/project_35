import { sql, db, type VercelPoolClient } from "@vercel/postgres";

/**
 * Vercel Postgres 클라이언트
 *
 * 사용법:
 * - sql`...`: 단일 쿼리 실행 (자동 연결 관리)
 * - db: 풀에서 클라이언트를 가져와 트랜잭션 등에 사용
 *
 * 예시:
 * ```ts
 * import { sql } from "@/server/db";
 *
 * const result = await sql`SELECT * FROM users WHERE id = ${userId}`;
 * ```
 */
export { sql, db };

/**
 * 트랜잭션 헬퍼
 *
 * @example
 * ```ts
 * const user = await withTransaction(async (client) => {
 *   const { rows } = await client.sql`INSERT INTO users ...`;
 *   await client.sql`INSERT INTO profiles ...`;
 *   return rows[0];
 * });
 * ```
 */
export async function withTransaction<T>(
  fn: (client: VercelPoolClient) => Promise<T>
): Promise<T> {
  const client = await db.connect();
  try {
    await client.sql`BEGIN`;
    const result = await fn(client);
    await client.sql`COMMIT`;
    return result;
  } catch (error) {
    await client.sql`ROLLBACK`;
    throw error;
  } finally {
    client.release();
  }
}

/**
 * 단순 ID 생성 (cuid 스타일)
 * 프로덕션에서는 nanoid나 cuid2 사용 권장
 */
export function generateId(): string {
  return `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 9)}`;
}
