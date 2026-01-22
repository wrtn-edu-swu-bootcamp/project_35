import { PrismaClient } from "@/db/prisma/generated/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    // 앱 자체는 DB 없이도 떠야 하므로(import 시점 throw는 피하고),
    // DB가 필요한 요청에서만 명확한 에러를 내도록 합니다.
    throw new Error("Missing DATABASE_URL. Set DATABASE_URL to use the database.");
  }
  return new PrismaClient({
    // Prisma 7.x: schema.prisma에 datasource url을 두지 않으므로,
    // Client에서 driver adapter(직접 DB 연결)를 제공해야 합니다.
    adapter: new PrismaPg({ connectionString }),
    log: ["warn", "error"]
  });
}

export function getPrisma() {
  const prisma = globalForPrisma.prisma ?? createPrismaClient();
  if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
  return prisma;
}

