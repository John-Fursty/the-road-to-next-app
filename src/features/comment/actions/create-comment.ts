"use server";

import { revalidatePath } from "next/cache";
import { getTranslations } from "next-intl/server";
import z from "zod";
import {
  ActionState,
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import * as attachmentSubjectDTO from "@/features/attachments/dto/attachment-subject-dto";
import { filesSchema } from "@/features/attachments/schema/files";
import * as attachmentService from "@/features/attachments/service";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import * as ticketData from "@/features/ticket/data";
import { ticketPath } from "@/paths";
import { findIdsFromText } from "@/utils/find-ids-from-text";
import * as commentData from "../data";

export const createComment = async (
  ticketId: string,
  _actionState: ActionState,
  formData: FormData,
): Promise<ActionState> => {
  const { user } = await getAuthOrRedirect();
  let comment;

  const t = await getTranslations("Attachments");
  const t2 = await getTranslations("ActionState");

  const createCommentSchema = z.object({
    content: z.string().min(1).max(1024),
    files: filesSchema(t),
  });

  try {
    const { content, files } = createCommentSchema.parse({
      content: formData.get("content"),
      files: formData.getAll("files"),
    });

    comment = await commentData.createComment({
      userId: user.id,
      ticketId,
      content,
      options: {
        includeUser: true,
        includeTicket: true,
      },
    });

    const subject = attachmentSubjectDTO.fromComment(comment);

    if (!subject) {
      return toActionState("ERROR", t2("ErrorCreateComment"));
    }

    await attachmentService.createAttachments({
      subject,
      entity: "COMMENT",
      entityId: comment.id,
      files,
    });

    await ticketData.connectReferencedTicket(
      ticketId,
      findIdsFromText("tickets", content),
    );
  } catch (error) {
    return fromErrorToAction(error);
  }

  revalidatePath(ticketPath(ticketId));
  return toActionState("SUCCESS", t2("SuccessCreateComment"), undefined, {
    ...comment,
    isOwner: true,
    // shouldReset: true,
  });
};
