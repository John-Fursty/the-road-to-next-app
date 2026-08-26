import { getAuth } from "@/features/auth/queries/get-auth";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { isOwner } from "@/features/auth/utils/is-owner";
import { getTicketPermission } from "@/features/membership/queries/get-ticket-permission";
import { prisma } from "@/lib/prisma";

export const getTicket = async (id: string) => {
  const { user, activeOrganization } = await getAuthOrRedirect();

  const ticket = await prisma.ticket.findUnique({
    where: {
      id,
    },
    include: {
      user: {
        select: {
          username: true,
        },
      },
    },
  });

  const activeMembership = await getTicketPermission(ticket?.organizationId);

  if (!ticket) return null;

  const isAdmin =
    activeOrganization?.membershipByUser.membershipRole == "ADMIN" ||
    activeOrganization?.membershipByUser.membershipRole == "HEADADMIN";

  let canDeleteTicket = false;

  if (!!activeMembership?.canDeleteTicket) {
    if (isAdmin) {
      canDeleteTicket = true;
    } else if (isOwner(user, ticket)) {
      canDeleteTicket = true;
    }
  }

  return {
    ...ticket,
    isOwner: isOwner(user, ticket),
    permission: {
      canDeleteTicket,
    },
  };
};
