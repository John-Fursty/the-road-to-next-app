"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { z } from "zod";
import { setCookieByKey } from "@/actions/cookies";
import {
  ActionState,
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { isOwner } from "@/features/auth/utils/is-owner";
import { prisma } from "@/lib/prisma";
import { ticketPath, ticketsPath } from "@/paths";

const upsertTicketScheme = z.object({
  title: z.string().min(1).max(30),
  content: z.string().min(1).max(1024),
  deadline: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Is required"),
  commentsEnabled: z.boolean(),
});

export const upsertTicket = async (
  id: string | undefined,
  _actionState: ActionState,
  formData: FormData,
) => {
  const t = await getTranslations("ActionState");
  const t2 = await getTranslations("Cookies");

  const { user, activeOrganization } = await getAuthOrRedirect();
  const isAdmin =
    activeOrganization?.membershipByUser.membershipRole === "ADMIN" ||
    activeOrganization?.membershipByUser.membershipRole === "HEADADMIN";

  try {
    if (!isAdmin) {
      return toActionState("ERROR", t("ErrorNotAuthorized"));
    }

    if (id) {
      const ticket = await prisma.ticket.findUnique({
        where: {
          id,
        },
      });

      if (!ticket || !isOwner(user, ticket, isAdmin)) {
        return toActionState("ERROR", t("ErrorNotAuthorized"));
      }
    }

    const data = upsertTicketScheme.parse({
      title: formData.get("title"),
      content: formData.get("content"),
      deadline: formData.get("deadline"),
      commentsEnabled: formData?.get("commentsEnabled") == "on",
    });

    const dbData = {
      ...data,
      userId: user.id,
    };

    await prisma.ticket.upsert({
      where: {
        id: id || "",
      },
      update: dbData,
      create: { ...dbData, organizationId: activeOrganization!.id },
    });
  } catch (error) {
    return fromErrorToAction(error, formData);
  }

  revalidatePath(ticketsPath());

  if (id) {
    await setCookieByKey("toast", t2("TicketCreated"));
    redirect(ticketPath(id));
  }

  return toActionState("SUCCESS", t("SuccessTicetCreated"));
};
