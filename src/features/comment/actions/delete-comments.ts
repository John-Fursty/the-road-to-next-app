"use server";

import { revalidatePath } from "next/cache";
import {
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { isOwner } from "@/features/auth/utils/is-owner";
import { prisma } from "@/lib/prisma";
import { ticketPath } from "@/paths";
import * as ticketService from "@/features/ticket/service";
import { getTranslations } from "next-intl/server";

export const deleteComment = async (commentId: string) => {
  const t = await getTranslations("ActionState");

  const { user } = await getAuthOrRedirect();

  const comment = await prisma.comment.findUnique({
    where: {
      id: commentId,
    },
  });

  if (!comment || !isOwner(user, comment)) {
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
    return fromErrorToAction("ERROR");
  }

  revalidatePath(ticketPath(comment.ticketId));

  return toActionState("SUCCESS", t("SuccessDeleteComment"));
};
