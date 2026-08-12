"use server";

import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { prisma } from "@/lib/prisma";

export const checkMembershipCount = async () => {
  const { user } = await getAuthOrRedirect();

  const count = await prisma.membership.count({
    where: {
      userId: user.id,
    },
  });

  return count;
};
