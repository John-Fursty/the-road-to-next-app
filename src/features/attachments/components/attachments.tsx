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
  const t2 = await getTranslations("ConfirmDialog");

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
                ? [
                    <AttachmentDeleteButton
                      key="0"
                      id={attachmentId}
                      title={t2("Title")}
                      description={t2("Description")}
                      toastDeleting={t2("SubmitButton")}
                      cancelButton={t2("CancelButton")}
                      submitButton={t2("ToastDeleting")}
                    />,
                  ]
                : []),
              ,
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
