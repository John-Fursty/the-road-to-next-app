"use client";

import { useActionState, useTransition } from "react";
import { FileInput } from "@/components/file-input";
import { Form } from "@/components/form/form";
import { FieldError } from "@/components/form/form-error";
import { SubmitButton } from "@/components/form/submit-button";
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state";
import { AttachmentEntity } from "@/generated/prisma/enums";
import { createAttachments } from "../actions/create-attachments";
import { ACCEPTED } from "../constants";
import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";

type AttachmentCreateFormProps = {
  entityId: string;
  entity: AttachmentEntity;
  buttons?: React.ReactNode;
  onSuccess?: () => void;
};

const AttachmentCreateForm = ({
  entityId,
  entity,
  buttons,
  onSuccess,
}: AttachmentCreateFormProps) => {
  const t = useTranslations("Attachments");

  const [actionState, action] = useActionState(
    createAttachments.bind(null, { entityId, entity }),
    EMPTY_ACTION_STATE,
  );

  return (
    <Form action={action} actionState={actionState} onSuccess={onSuccess}>
      <FileInput name="files" id="files" multiple accept={ACCEPTED.join(",")} />
      <FieldError actionState={actionState} name="files" />

      {buttons || <SubmitButton label={t("TitleUpload")} />}
    </Form>
  );
};

export { AttachmentCreateForm };
