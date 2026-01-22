/**
 * 데이터베이스 마이그레이션 스크립트
 *
 * 사용법:
 * 1. Vercel Postgres 연결 설정 (환경변수)
 * 2. pnpm db:migrate 실행
 *
 * 주의: 이 스크립트는 기존 테이블을 삭제하지 않습니다.
 * 초기 설정 또는 스키마 변경 시에만 사용하세요.
 */

import { sql } from "@vercel/postgres";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function migrate() {
  console.log("🚀 데이터베이스 마이그레이션 시작...\n");

  try {
    // schema.sql 파일 읽기
    const schemaPath = join(__dirname, "schema.sql");
    const schema = readFileSync(schemaPath, "utf-8");

    // SQL 문을 개별로 실행하기 위해 분리
    // 세미콜론으로 분리하되, 함수 내부의 세미콜론은 무시
    const statements = splitSqlStatements(schema);

    console.log(`📄 ${statements.length}개의 SQL 문을 실행합니다.\n`);

    for (let i = 0; i < statements.length; i++) {
      const stmt = statements[i].trim();
      if (!stmt) continue;

      try {
        await sql.query(stmt);
        console.log(`✅ [${i + 1}/${statements.length}] 실행 완료`);
      } catch (error) {
        // 이미 존재하는 객체 에러는 무시 (42P07: duplicate_table, 42710: duplicate_object)
        if (error.code === "42P07" || error.code === "42710") {
          console.log(`⏭️  [${i + 1}/${statements.length}] 이미 존재함 (스킵)`);
        } else {
          console.error(`❌ [${i + 1}/${statements.length}] 오류:`, error.message);
          console.error("   SQL:", stmt.slice(0, 100) + "...");
        }
      }
    }

    console.log("\n✨ 마이그레이션 완료!");
  } catch (error) {
    console.error("❌ 마이그레이션 실패:", error);
    process.exit(1);
  }
}

/**
 * SQL 문을 세미콜론으로 분리
 * 함수 정의 내부의 세미콜론은 보존
 */
function splitSqlStatements(sql) {
  const statements = [];
  let current = "";
  let inFunction = false;

  const lines = sql.split("\n");

  for (const line of lines) {
    const trimmed = line.trim();

    // 주석 라인 스킵
    if (trimmed.startsWith("--")) {
      continue;
    }

    // 함수 시작 감지
    if (trimmed.includes("$$ LANGUAGE") || trimmed.includes("$$;")) {
      inFunction = false;
    }
    if (trimmed.includes("AS $$")) {
      inFunction = true;
    }

    current += line + "\n";

    // 함수 외부에서 세미콜론으로 끝나면 문 분리
    if (!inFunction && trimmed.endsWith(";")) {
      statements.push(current.trim());
      current = "";
    }
  }

  // 남은 부분이 있으면 추가
  if (current.trim()) {
    statements.push(current.trim());
  }

  return statements.filter((s) => s.length > 0);
}

migrate();
