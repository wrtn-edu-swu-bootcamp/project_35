type EnvKey =
  | "POSTGRES_URL"
  | "NEXTAUTH_SECRET"
  | "NEXTAUTH_URL"
  | "EMAIL_FROM"
  | "RESEND_API_KEY"
  | "MFDS_API_KEY"
  | "SENTRY_DSN"
  | "CRON_SECRET";

function readEnv(key: EnvKey) {
  const v = process.env[key];
  return v && v.trim().length > 0 ? v : undefined;
}

/**
 * 서버에서만 사용하세요.
 * - 라우트 핸들러/서비스 레이어에서 필요한 env를 강제하기 위한 유틸
 *
 * Vercel Postgres 환경변수는 Vercel 대시보드에서 자동 설정됩니다.
 * @vercel/postgres SDK가 자동으로 POSTGRES_* 환경변수를 사용합니다.
 */
export const env = {
  POSTGRES_URL: readEnv("POSTGRES_URL"),
  NEXTAUTH_SECRET: readEnv("NEXTAUTH_SECRET"),
  NEXTAUTH_URL: readEnv("NEXTAUTH_URL"),
  EMAIL_FROM: readEnv("EMAIL_FROM"),
  RESEND_API_KEY: readEnv("RESEND_API_KEY"),
  MFDS_API_KEY: readEnv("MFDS_API_KEY"),
  SENTRY_DSN: readEnv("SENTRY_DSN"),
  CRON_SECRET: readEnv("CRON_SECRET")
} as const;

export function requireEnv<K extends keyof typeof env>(key: K): NonNullable<(typeof env)[K]> {
  const v = env[key];
  if (!v) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return v as NonNullable<(typeof env)[K]>;
}

