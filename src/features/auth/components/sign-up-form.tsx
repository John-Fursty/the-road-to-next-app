"use client";

import { useActionState } from "react";
import { Form } from "@/components/form/form";
import { FieldError } from "@/components/form/form-error";
import { SubmitButton } from "@/components/form/submit-button";
import {
  ActionState,
  EMPTY_ACTION_STATE,
} from "@/components/form/utils/to-action-state";
import { Input } from "@/components/ui/input";
import { signUp } from "../actions/sign-up";

type SignUpFormProps = {
  usernamePlaceholder: string;
  emailPlaceholder: string;
  passwordPlaceholder: string;
  confirmPasswordPlaceholder: string;
  signUpLabel: string;
  organizationId?: string;
};

const SignUpForm = ({
  usernamePlaceholder,
  emailPlaceholder,
  passwordPlaceholder,
  confirmPasswordPlaceholder,
  signUpLabel,
  organizationId,
}: SignUpFormProps) => {
  // const [actionState, action] = useActionState(
  //   organizationId ? signUp.bind(null, organizationId) : signUp,
  //   EMPTY_ACTION_STATE,
  // );
  const [actionState, action] = useActionState(
    async (state: ActionState, formData: FormData) => {
      // Передаём organizationId, state, formData (соответствует сигнатуре signUp)
      return signUp(state, formData, organizationId);
    },
    EMPTY_ACTION_STATE,
  );

  return (
    <Form action={action} actionState={actionState}>
      <Input
        name="username"
        placeholder={usernamePlaceholder}
        defaultValue={actionState.payload?.get("username") as string}
      />
      <FieldError actionState={actionState} name="username" />

      <Input
        name="email"
        placeholder={emailPlaceholder}
        defaultValue={actionState.payload?.get("email") as string}
      />
      <FieldError actionState={actionState} name="email" />

      <Input
        name="password"
        placeholder={passwordPlaceholder}
        type="password"
        defaultValue={actionState.payload?.get("password") as string}
      />
      <FieldError actionState={actionState} name="password" />

      <Input
        name="confirmPassword"
        placeholder={confirmPasswordPlaceholder}
        type="password"
        defaultValue={actionState.payload?.get("confirmPassword") as string}
      />
      <FieldError actionState={actionState} name="confirmPassword" />

      <SubmitButton label={signUpLabel} />
    </Form>
  );
};

export { SignUpForm };
