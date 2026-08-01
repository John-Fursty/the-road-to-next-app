"use client";

import { useActionState } from "react";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state";
import { acceptInvitation } from "../actions/accept-invitation";
import { useTranslations } from "next-intl";

type InvitationAcceptFormProps = {
  tokenId: string;
  label: string;
};

const InvitationAcceptForm = ({
  tokenId,
  label,
}: InvitationAcceptFormProps) => {
  const [actionState, action] = useActionState(
    acceptInvitation.bind(null, tokenId),
    EMPTY_ACTION_STATE,
  );

  return (
    <Form action={action} actionState={actionState}>
      <SubmitButton label={label} />
    </Form>
  );
};

export { InvitationAcceptForm };
