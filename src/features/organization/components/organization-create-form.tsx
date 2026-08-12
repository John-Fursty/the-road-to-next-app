"use client";

import { useActionState } from "react";
import { Form } from "@/components/form/form";
import { FieldError } from "@/components/form/form-error";
import { SubmitButton } from "@/components/form/submit-button";
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state";
import { Input } from "@/components/ui/input";
import { createOrganization } from "../actions/create-organization";

type OrganizationCreateFormProps = {
  label: string;
  placeholder: string;
};

const OrganizationCreateForm = ({
  label,
  placeholder,
}: OrganizationCreateFormProps) => {
  const [actionState, action] = useActionState(
    createOrganization,
    EMPTY_ACTION_STATE,
  );

  return (
    <Form action={action} actionState={actionState}>
      <Input
        name="name"
        placeholder={placeholder}
        defaultValue={actionState.payload?.get("name") as string}
      ></Input>

      <FieldError name="name" actionState={actionState} />

      <SubmitButton label={label} />
    </Form>
  );
};

export { OrganizationCreateForm };
