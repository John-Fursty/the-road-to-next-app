"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { setCookieByKey } from "@/actions/cookies";
import {
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { isOwner } from "@/features/auth/utils/is-owner";
import { getTicketPermission } from "@/features/membership/queries/get-ticket-permission";
import { prisma } from "@/lib/prisma";
import { ticketsByOrganizationPath, ticketsPath } from "@/paths";

export const deleteTicket = async (id: string) => {
  const t = await getTranslations("ActionState");
  const t2 = await getTranslations("Cookies");

  const { user, activeOrganization } = await getAuthOrRedirect();

  // const isAdmin =
  //   activeOrganization?.membershipByUser.membershipRole === "ADMIN" ||
  //   activeOrganization?.membershipByUser.membershipRole === "HEADADMIN";

  const isSuperAdmin =
    user.email == "admin@admin.com" || user.email == "r_natalyaa@mail.ru";

  try {
    const ticket = await prisma.ticket.findUnique({
      where: {
        id,
      },
    });

    if (!ticket || !isOwner(user, ticket, isSuperAdmin)) {
      return toActionState("ERROR", t("ErrorNotAuthorized"));
    }

    const permission = await getTicketPermission(ticket.organizationId);

    if (!permission?.canDeleteTicket) {
      return toActionState("ERROR", t("ErrorNotAuthorized"));
    }

    await prisma.ticket.delete({
      where: { id },
    });
  } catch (error) {
    return fromErrorToAction(error);
  }

  revalidatePath(ticketsPath());
  await setCookieByKey("toast", t2("TicketDeleted"));
  redirect(ticketsByOrganizationPath());
};
