"use server";

import { revalidatePath } from "next/cache";
import { getTranslations } from "next-intl/server";
import {
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { isOwner } from "@/features/auth/utils/is-owner";
import * as ticketService from "@/features/ticket/service";
import { prisma } from "@/lib/prisma";
import { ticketPath } from "@/paths";

export const deleteComment = async (commentId: string) => {
  const t = await getTranslations("ActionState");

  const { user, activeOrganization } = await getAuthOrRedirect();
  const isAdmin =
    activeOrganization?.membershipByUser.membershipRole === "ADMIN" ||
    activeOrganization?.membershipByUser.membershipRole === "HEADADMIN";

  const comment = await prisma.comment.findUnique({
    where: {
      id: commentId,
    },
  });

  if (!comment || !isOwner(user, comment, isAdmin)) {
    return toActionState("ERROR", t("ErrorDeleteComment"));
  }

  try {
    await prisma.comment.delete({
      where: {
        id: commentId,
      },
    });

    await ticketService.disconnectReferencedTicketViaComment(comment);
  } catch (error) {
    return fromErrorToAction(error);
  }

  revalidatePath(ticketPath(comment.ticketId));

  return toActionState("SUCCESS", t("SuccessDeleteComment"));
};
