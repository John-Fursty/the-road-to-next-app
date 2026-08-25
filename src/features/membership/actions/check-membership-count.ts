"use server";

import { prisma } from "@/lib/prisma";

export const checkMembershipCount = async (userId: string) => {
  const count = await prisma.membership.count({
    where: {
      userId,
    },
  });

  return count;
};
