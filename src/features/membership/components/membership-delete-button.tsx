"use client";

import { useConfirmDialog } from "@/components/confirm-dialog";
import { Button } from "@/components/ui/button";
import { LucideLoaderCircle, LucideLogOut } from "lucide-react";
import { deleteMembership } from "../actions/delete-membership";
import { useRouter } from "next/navigation";

type MembershipDeleteButtonProps = {
  userId: string;
  organizationId: string;
  title: string;
  description: string;
  toastDeleting: string;
  cancelButton: string;
  submitButton: string;
};

const MembershipDeleteButton = ({
  userId,
  organizationId,
  title,
  description,
  toastDeleting,
  cancelButton,
  submitButton,
}: MembershipDeleteButtonProps) => {
  const router = useRouter();

  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteMembership.bind(null, { userId, organizationId }),
    trigger: (isPending) => (
      <Button variant="destructive" size="icon">
        {isPending ? (
          <LucideLoaderCircle className="h-4 w-4 animate-spin" />
        ) : (
          <LucideLogOut className="w-4 h-4" />
        )}
      </Button>
    ),
    onSuccess: () => {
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

export { MembershipDeleteButton };
