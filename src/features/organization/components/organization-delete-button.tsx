"use client";

import { LucideLoaderCircle, LucideTrash } from "lucide-react";
import { redirect, useRouter } from "next/navigation";
import { useConfirmDialog } from "@/components/confirm-dialog";
import { Button } from "@/components/ui/button";
import { deleteOrganization } from "../actions/delete-organization";
import { useEffect, useState } from "react";
import { checkMembershipCount } from "@/features/membership/actions/check-membership-count";
import { signInPath } from "@/paths";

type OrganizationDeleteButtonProps = {
  organizationId: string;
  userId: string;
  title: string;
  description: string;
  toastDeleting: string;
  cancelButton: string;
  submitButton: string;
  titleForce: string;
  descriptionForce: string;
  toastDeletingForce: string;
  submitButtonForce: string;
};

const OrganizationDeleteButton = ({
  organizationId,
  userId,
  title,
  description,
  toastDeleting,
  cancelButton,
  submitButton,
  titleForce,
  descriptionForce,
  toastDeletingForce,
  submitButtonForce,
}: OrganizationDeleteButtonProps) => {
  const router = useRouter();
  const [membershipCount, setMembershipCount] = useState<number | null>(null);

  useEffect(() => {
    const getCount = async () => {
      const count = await checkMembershipCount(userId);

      setMembershipCount(count);
    };

    getCount();
  }, []);

  const isLastMembership = membershipCount === 1;

  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteOrganization.bind(null, organizationId),
    trigger: (isPending) => (
      <Button variant="destructive" size="icon">
        {isPending ? (
          <LucideLoaderCircle className="w-4 h-4 animate-spin" />
        ) : (
          <LucideTrash className="w-4 h-4" />
        )}
      </Button>
    ),
    onSuccess: () => {
      router.refresh();

      if (isLastMembership) {
        redirect(signInPath());
      }
    },
    title: isLastMembership ? titleForce : title,
    description: isLastMembership ? descriptionForce : description,
    toastDeleting: isLastMembership ? toastDeletingForce : toastDeleting,
    cancelButton,
    submitButton: isLastMembership ? submitButtonForce : submitButton,
  });

  return (
    <>
      {deleteDialog}
      {deleteButton}
    </>
  );
};

export { OrganizationDeleteButton };
