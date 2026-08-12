"use client";

import { useActionState } from "react";
import { Form } from "@/components/form/form";
import { FieldError } from "@/components/form/form-error";
import { SubmitButton } from "@/components/form/submit-button";
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state";
import { Input } from "@/components/ui/input";
import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect";
import { profileChange } from "../actions/profile-change";

type ProfileChangeFormProps = {
  placeholder: string;
  label: string;
};

const ProfileChangeForm = ({ placeholder, label }: ProfileChangeFormProps) => {
  const [actionState, action] = useActionState(
    profileChange,
    EMPTY_ACTION_STATE,
  );

  return (
    <Form action={action} actionState={actionState}>
      <Input
        type="name"
        name="name"
        placeholder={placeholder}
        defaultValue={actionState.payload?.get("name") as string}
      />
      <FieldError actionState={actionState} name="name" />

      <SubmitButton label={label} />
    </Form>
  );
};

export { ProfileChangeForm };
