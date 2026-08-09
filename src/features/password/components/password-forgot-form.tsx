"use client";

import { useActionState } from "react";
import { Form } from "@/components/form/form";
import { FieldError } from "@/components/form/form-error";
import { SubmitButton } from "@/components/form/submit-button";
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state";
import { Input } from "@/components/ui/input";
import { passwordForgot } from "../actions/password-forgot";

type PasswordForgotFormProps = {
  placeholder: string;
  label: string;
};

const PasswordForgotForm = ({
  placeholder,
  label,
}: PasswordForgotFormProps) => {
  const [actionState, action] = useActionState(
    passwordForgot,
    EMPTY_ACTION_STATE,
  );

  return (
    <Form action={action} actionState={actionState}>
      <Input
        name="email"
        placeholder={placeholder}
        defaultValue={actionState.payload?.get("email") as string}
      />
      <FieldError actionState={actionState} name="email" />

      <SubmitButton label={label} />
    </Form>
  );
};

export { PasswordForgotForm };
