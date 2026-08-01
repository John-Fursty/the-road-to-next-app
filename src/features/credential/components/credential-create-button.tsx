"use client";

import { useActionState, useState } from "react";
import { Form } from "@/components/form/form";
import { FieldError } from "@/components/form/form-error";
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { LucidePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/form/submit-button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { createCredential } from "../actions/create-credential";
import { useTranslations } from "next-intl";

type CredentialCreateButtonProps = {
  organizationId: string;
  t: ReturnType<typeof useTranslations>;
};

const CredentialCreateButton = ({
  organizationId,
  t,
}: CredentialCreateButtonProps) => {
  const [open, setOpen] = useState(false);

  const [actionState, action] = useActionState(
    createCredential.bind(null, organizationId),
    EMPTY_ACTION_STATE,
  );

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <LucidePlus className="w-4 h-4" />
          {t("ButtonCreate")}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle> {t("ButtonCreate")}</DialogTitle>
          <DialogDescription>{t("Description")} </DialogDescription>
        </DialogHeader>
        <Form
          action={action}
          actionState={actionState}
          onSuccess={handleClose}
          toastOptions={{ duration: Infinity, closeButton: true }}
        >
          <div className="grid gap-4 py-4">
            <div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  {t("NameLabel")}
                </Label>
                <Input name="name" id="name" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <div />
                <div className="col-span-3">
                  <FieldError
                    actionState={actionState}
                    name="name"
                  ></FieldError>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              {t("CancelLabel")}
            </Button>
            <SubmitButton label={t("CreateButton")} />
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export { CredentialCreateButton };
