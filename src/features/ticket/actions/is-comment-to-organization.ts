"use server";

import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { getActiveOrganization } from "@/features/organization/queries/get-active-organization";
import { prisma } from "@/lib/prisma";

const isCommentToOrganization = async (ticketId: string) => {
  await getAuthOrRedirect();
  const organization = await getActiveOrganization();

  const ticketCount = await prisma.ticket.count({
    where: {
      id: ticketId,
      organizationId: organization?.id,
    },
  });

  return ticketCount > 0;
};

export { isCommentToOrganization };
