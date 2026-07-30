"use server";

import {
  ActionState,
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { isOwner } from "@/features/auth/utils/is-owner";
import { ticketPath } from "@/paths";
import { revalidatePath } from "next/cache";
import z from "zod";
import { AttachmentEntity } from "@/generated/prisma/client";
import * as attachmentService from "../service";
import { filesSchema } from "../schema/files";
import { getTranslations } from "next-intl/server";

type CreateAttachmentArgs = {
  entityId: string;
  entity: AttachmentEntity;
};

export const createAttachments = async (
  { entityId, entity }: CreateAttachmentArgs,
  _actionState: ActionState,
  formData: FormData,
) => {
  const t = await getTranslations("ActionState");

  const { user } = await getAuthOrRedirect();

  const createAttachmentsSchema = z.object({
    files: filesSchema(t).refine(
      (files) => files.length !== 0,
      t("FileRequiredError"),
    ),
  });

  const subject = await attachmentService.getAttachmentSubject(
    entityId,
    entity,
  );

  if (!subject) {
    return toActionState("ERROR", t("ErrorNotFound"));
  }

  if (!isOwner(user, subject)) {
    return toActionState("ERROR", t("ErrorNotOwner"));
  }

  try {
    const { files } = createAttachmentsSchema.parse({
      files: formData.getAll("files"),
    });

    await attachmentService.createAttachments({
      subject,
      entity,
      entityId,
      files,
    });
  } catch (error) {
    return fromErrorToAction(error);
  }

  revalidatePath(ticketPath(subject.ticketId));

  return toActionState("SUCCESS", t("SuccessUpload"));
};
