"use client";

import { LucideLoaderCircle, LucidePencil } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useConfirmDialog } from "@/components/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { editOrganization } from "../actions/edit-organization";

type OrganizationEditButtonProps = {
  organizationId: string;
  currentName: string;
  title: string;
  description: string;
  toastUpdating: string;
  cancelButton: string;
  submitButton: string;
  inputPlaceholder: string;
};

const OrganizationEditButton = ({
  organizationId,
  currentName,
  title,
  description,
  toastUpdating,
  cancelButton,
  submitButton,
  inputPlaceholder,
}: OrganizationEditButtonProps) => {
  const router = useRouter();
  const [newName, setNewName] = useState(currentName);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewName(e.target.value);
  };

  const [editButton, editDialog] = useConfirmDialog({
    action: async () => {
      return await editOrganization({
        organizationId,
        name: newName,
      });
    },
    trigger: (isPending) => (
      <Button variant="outline" size="icon">
        {isPending ? (
          <LucideLoaderCircle className="h-4 w-4 animate-spin" />
        ) : (
          <LucidePencil className="h-4 w-4" />
        )}
      </Button>
    ),
    onSuccess: () => {
      router.refresh();
    },
    title,
    description,
    toastDeleting: toastUpdating,
    cancelButton,
    submitButton,
    renderContent: ({ isPending }) => (
      <div>
        <Input
          id="organization-name"
          type="text"
          value={newName}
          onChange={handleNameChange}
          placeholder={inputPlaceholder}
          disabled={isPending}
          autoFocus
          className="mt-2"
        />
      </div>
    ),
  });

  return (
    <>
      {editDialog}
      {editButton}
    </>
  );
};

export { OrganizationEditButton };
