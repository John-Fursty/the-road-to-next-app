"use client";

import { useActionState, useRef, useState } from "react";
import {
  DatePicker,
  ImperativeHandleFromDatePicker,
} from "@/components/date-picker";
import { Form } from "@/components/form/form";
import { FieldError } from "@/components/form/form-error";
import { SubmitButton } from "@/components/form/submit-button";
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Ticket } from "@/generated/prisma/client";
import { upsertTicket } from "../actions/upsert-ticket";
import { CustomSwitch } from "@/components/ui/custom-switch";

type TicketUpsertFormProps = {
  ticket?: Ticket;
  title: string;
  content: string;
  edit: string;
  deadline: string;
  create: string;
  commentsEnabledLabel: string;
  commentsDisabledLabel: string;
};

export const TicketUpsertForm = ({
  ticket,
  title,
  content,
  deadline,
  edit,
  create,
  commentsEnabledLabel,
  commentsDisabledLabel,
}: TicketUpsertFormProps) => {
  const [actionState, action] = useActionState(
    upsertTicket.bind(null, ticket?.id),
    EMPTY_ACTION_STATE,
  );

  const dataPickerImperativeHandleRef =
    useRef<ImperativeHandleFromDatePicker>(null);

  const [commentsEnabled, setCommentsEnabled] = useState(
    ticket?.commentsEnabled ?? true,
  );

  const handleSuccess = () => {
    dataPickerImperativeHandleRef.current?.reset();
  };

  return (
    <Form action={action} actionState={actionState} onSuccess={handleSuccess}>
      <Label htmlFor="title">{title}</Label>
      <Input
        type="text"
        name="title"
        id="title"
        defaultValue={
          (actionState.payload?.get("title") as string) ?? ticket?.title
        }
      />
      <FieldError actionState={actionState} name="title" />

      <Label htmlFor="content">{content}</Label>
      <Textarea
        name="content"
        id="content"
        defaultValue={
          (actionState.payload?.get("content") as string) ?? ticket?.content
        }
      />
      <FieldError actionState={actionState} name="content" />

      <div className="flex flex-col gap-y-2">
        <div className="flex gap-x-2">
          <div className="w-1/2 flex flex-col gap-y-1 mr-10">
            <Label htmlFor="deadline">{deadline}</Label>
            <DatePicker
              id="deadline"
              defaultValue={
                (actionState.payload?.get("deadline") as string) ??
                ticket?.deadline
              }
              name="deadline"
              imperativeHandleRef={dataPickerImperativeHandleRef}
            />
            <FieldError actionState={actionState} name="deadline" />
          </div>

          <div className="w-1/2 flex flex-col gap-y-1">
            <Label htmlFor="commentsEnabled">
              {commentsEnabled ? commentsEnabledLabel : commentsDisabledLabel}
            </Label>
            <div className="flex items-center gap-x-3 pt-1">
              <CustomSwitch
                id="commentsEnabled"
                name="commentsEnabled"
                checked={commentsEnabled}
                onCheckedChange={setCommentsEnabled}
                size="md" // sm | md | lg | xl
                color="danger" // primary | success | warning | danger
              />
            </div>
            <input
              type="hidden"
              name="commentsEnabled"
              value={String(commentsEnabled)}
            />
          </div>
        </div>
      </div>

      <SubmitButton label={ticket ? edit : create} />
    </Form>
  );
};
