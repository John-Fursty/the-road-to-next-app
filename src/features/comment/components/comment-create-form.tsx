"use client";

import { useTranslations } from "next-intl";
import { useActionState } from "react";
import { FileInput } from "@/components/file-input";
import { Form } from "@/components/form/form";
import { FieldError } from "@/components/form/form-error";
import { SubmitButton } from "@/components/form/submit-button";
import {
  ActionState,
  EMPTY_ACTION_STATE,
} from "@/components/form/utils/to-action-state";
import { Placeholder } from "@/components/placeholder";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ACCEPTED } from "@/features/attachments/constants";
import { createComment } from "../actions/create-comment";
import { CommentWithMetadata } from "../types";

type CommentCreateFormProps = {
  ticketId: string;
  onCreateComment?: (comment: CommentWithMetadata | undefined) => void;
  label: string;
  placeholder: string;
};

const CommentCreateForm = ({
  ticketId,
  onCreateComment,
  label,
  placeholder,
}: CommentCreateFormProps) => {
  const [actionState, action] = useActionState(
    createComment.bind(null, ticketId),
    EMPTY_ACTION_STATE,
  );

  const handleSuccess = (
    actionState: ActionState<CommentWithMetadata | undefined>,
  ) => {
    onCreateComment?.(actionState.data);
  };

  return (
    <Form action={action} actionState={actionState} onSuccess={handleSuccess}>
      <Textarea name="content" placeholder={placeholder}></Textarea>
      <FieldError name="content" actionState={actionState} />

      <FileInput name="files" id="files" multiple accept={ACCEPTED.join(",")} />
      <FieldError actionState={actionState} name="files"></FieldError>

      <SubmitButton label={label} />
    </Form>
  );
};

export { CommentCreateForm };
