"use client";

import { useActionState } from "react";
import { Form } from "@/components/form/form";
import { FieldError } from "@/components/form/form-error";
import { SubmitButton } from "@/components/form/submit-button";
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state";
import { Input } from "@/components/ui/input";
import { signIn } from "../actions/sign-in";
import { useTranslations } from "next-intl";

type SignInFormProps = {
  emailPlaceholder: string;
  passwordPlaceholder: string;
  signInLabel: string;
};

const SignInForm = ({
  emailPlaceholder,
  passwordPlaceholder,
  signInLabel,
}: SignInFormProps) => {
  const [actionState, action] = useActionState(signIn, EMPTY_ACTION_STATE);

  return (
    <Form action={action} actionState={actionState}>
      <Input
        name="email"
        placeholder={emailPlaceholder}
        defaultValue={actionState.payload?.get("email") as string}
      />
      <FieldError actionState={actionState} name="email" />

      <Input
        name="password"
        type="password"
        placeholder={passwordPlaceholder}
        defaultValue={actionState.payload?.get("password") as string}
      />
      <FieldError actionState={actionState} name="password" />

      <SubmitButton label={signInLabel} />
    </Form>
  );
};

export { SignInForm };
