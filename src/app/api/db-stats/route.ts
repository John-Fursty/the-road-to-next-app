import { prisma } from "@/lib/prisma";

export async function GET() {
  const pool = (prisma as any)._engine?.adapter?.pool;

  return Response.json({
    totalConnections: pool?.totalCount || 0,
    idleConnections: pool?.idleCount || 0,
    waitingClients: pool?.waitingCount || 0,
    maxConfigured: 2,
  });
}
