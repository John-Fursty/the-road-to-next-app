"use client";

import { LucideLoaderCircle, LucideTrash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useConfirmDialog } from "@/components/confirm-dialog";
import { Button } from "@/components/ui/button";
import { deleteCredential } from "../actions/delete-credential";

type CredentialDeleteButtonProps = {
  id: string;
  organizationId: string;
  title: string;
  description: string;
  toastDeleting: string;
  cancelButton: string;
  submitButton: string;
};

const CredentialDeleteButton = ({
  id,
  organizationId,
  title,
  description,
  toastDeleting,
  cancelButton,
  submitButton,
}: CredentialDeleteButtonProps) => {
  const router = useRouter();

  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteCredential.bind(null, { id, organizationId }),
    trigger: (isPending) => (
      <Button variant="destructive" size="icon">
        {isPending ? (
          <LucideLoaderCircle className="h-4 w-4 animate-spin" />
        ) : (
          <LucideTrash className="w-4 h-4" />
        )}
      </Button>
    ),
    onSuccess() {
      router.refresh();
    },
    title,
    description,
    toastDeleting,
    cancelButton,
    submitButton,
  });

  return (
    <>
      {deleteDialog}
      {deleteButton}
    </>
  );
};

export { CredentialDeleteButton };
