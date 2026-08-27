import { getTranslations } from "next-intl/server";
import { CardCompact } from "@/components/card-compact";
import { AttachmentEntity } from "@/generated/prisma/enums";
import { getAttachments } from "../queries/get-attachments";
import { AttachmentCreateForm } from "./attachment-create-form";
import { AttachmentDeleteButton } from "./attachment-delete-button";
import { AttachmentList } from "./attachment-list";

type AttachmentsProps = {
  entityId: string;
  entity: AttachmentEntity;
  isOwner: boolean;
  isAdmin: boolean;
};

const Attachments = async ({
  entityId,
  entity,
  isOwner,
  isAdmin,
}: AttachmentsProps) => {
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
            isAdmin={isAdmin}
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
