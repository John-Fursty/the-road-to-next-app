"use server";

import { getTranslations } from "next-intl/server";
import {
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { isOwner } from "@/features/auth/utils/is-owner";
import { inngest } from "@/lib/inngest";
import { prisma } from "@/lib/prisma";
import * as attachmentData from "../data";
import * as attachmentSubjectDTO from "../dto/attachment-subject-dto";

export const deleteAttachment = async (id: string) => {
  const t = await getTranslations("ActionState");
  const { user, activeOrganization } = await getAuthOrRedirect();
  const isAdmin =
    activeOrganization?.membershipByUser.membershipRole === "ADMIN" ||
    activeOrganization?.membershipByUser.membershipRole === "HEADADMIN";

  const attachment = await attachmentData.getAttachment(id);

  let subject;
  switch (attachment?.entity) {
    case "TICKET":
      subject = attachmentSubjectDTO.fromTicket(attachment.ticket);
      break;
    case "COMMENT":
      subject = attachmentSubjectDTO.fromComment(attachment.comment);
      break;
  }

  if (!subject || !attachment) {
    return toActionState("ERROR", t("ErrorNotFound"));
  }

  if (!isOwner(user, subject, isAdmin)) {
    return toActionState("ERROR", t("ErrorNotAuthorized"));
  }

  try {
    await prisma.attachment.delete({
      where: {
        id,
      },
    });

    await inngest.send({
      name: "app/attachment.deleted",
      data: {
        organizationId: subject.organizationId,
        entityId: subject.entityId,
        entity: attachment.entity,
        fileName: attachment.name,
        attachmentId: id,
      },
    });
  } catch (error) {
    return fromErrorToAction(error);
  }

  return toActionState("SUCCESS", t("SuccessDeleted"));
};
