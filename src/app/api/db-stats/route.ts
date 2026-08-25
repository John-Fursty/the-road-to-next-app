import { prisma } from "@/lib/prisma";

interface PrismaEngine {
  _engine?: {
    adapter?: {
      pool?: {
        totalCount: number;
        idleCount: number;
        waitingCount: number;
      };
    };
  };
}

export async function GET() {
  const prismaWithEngine = prisma as unknown as PrismaEngine;
  const pool = prismaWithEngine._engine?.adapter?.pool;

  return Response.json({
    totalConnections: pool?.totalCount || 0,
    idleConnections: pool?.idleCount || 0,
    waitingClients: pool?.waitingCount || 0,
    maxConfigured: 2,
  });
}
