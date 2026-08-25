"use server";

import { revalidatePath } from "next/cache";
import { getTranslations } from "next-intl/server";
import z from "zod";
import {
  ActionState,
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { isOwner } from "@/features/auth/utils/is-owner";
import { AttachmentEntity } from "@/generated/prisma/client";
import { ticketPath } from "@/paths";
import { filesSchema } from "../schema/files";
import * as attachmentService from "../service";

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
  const t2 = await getTranslations("Attachments");

  const { user } = await getAuthOrRedirect();

  const createAttachmentsSchema = z.object({
    files: filesSchema(t2).refine(
      (files) => files.length !== 0,
      t2("FileRequiredError"),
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
      files: formData.getAll("files") as File[],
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
