"use client";

import { LucidePlus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SignUpForm } from "./sign-up-form"; // путь к вашему компоненту

type LoginCreateButtonProps = {
  organizationId: string;
  buttonCreate: string;
  description: string;
  usernamePlaceholder: string;
  emailPlaceholder: string;
  passwordPlaceholder: string;
  confirmPasswordPlaceholder: string;
  submitButton: string;
  cancelButton?: string; // опционально, если нужна кнопка "Отмена"
};

const LoginCreateButton = ({
  organizationId,
  buttonCreate,
  description,
  usernamePlaceholder,
  emailPlaceholder,
  passwordPlaceholder,
  confirmPasswordPlaceholder,
  submitButton,
  cancelButton,
}: LoginCreateButtonProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <LucidePlus className="w-4 h-4" />
          {buttonCreate}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{buttonCreate}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <SignUpForm
          usernamePlaceholder={usernamePlaceholder}
          emailPlaceholder={emailPlaceholder}
          passwordPlaceholder={passwordPlaceholder}
          confirmPasswordPlaceholder={confirmPasswordPlaceholder}
          signUpLabel={submitButton}
          organizationId={organizationId}
        />
        {cancelButton && (
          <div className="flex justify-end mt-4">
            <Button variant="outline" onClick={() => setOpen(false)}>
              {cancelButton}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export { LoginCreateButton };
