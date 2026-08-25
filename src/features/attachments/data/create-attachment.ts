import { AttachmentEntity } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";

type CreateAttachmentArgs = {
  name: string;
  entity: AttachmentEntity;
  entityId: string;
  fileType?: string;
};

export const createAttachment = async ({
  name,
  entity,
  entityId,
  fileType,
}: CreateAttachmentArgs) => {
  return await prisma.attachment.create({
    data: {
      name,
      ...(entity === "TICKET" ? { ticketId: entityId } : {}),
      ...(entity === "COMMENT" ? { commentId: entityId } : {}),
      entity,
      fileType,
    },
  });
};
