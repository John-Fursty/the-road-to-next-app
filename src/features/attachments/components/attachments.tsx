import { CardCompact } from "@/components/card-compact";
import { AttachmentCreateForm } from "./attachment-create-form";
import { getAttachments } from "../queries/get-attachments";
import { AttachmentList } from "./attachment-list";
import { AttachmentDeleteButton } from "./attachment-delete-button";
import { AttachmentEntity } from "@/generated/prisma/enums";
import { getTranslations } from "next-intl/server";

type AttachmentsProps = {
  entityId: string;
  entity: AttachmentEntity;
  isOwner: boolean;
};

const Attachments = async ({ entityId, entity, isOwner }: AttachmentsProps) => {
  const attachments = await getAttachments(entityId, entity);
  const t = await getTranslations("Attachments");

  return (
    <CardCompact
      title={t("Title")}
      description={t("Description")}
      content={
        <>
          <AttachmentList
            attachments={attachments}
            buttons={(attachmentId) => [
              ...(isOwner
                ? [<AttachmentDeleteButton key="0" id={attachmentId} />]
                : []),
            ]}
          />

          {isOwner && (
            <AttachmentCreateForm entityId={entityId} entity={entity} />
          )}
        </>
      }
    />
  );
};

export { Attachments };
