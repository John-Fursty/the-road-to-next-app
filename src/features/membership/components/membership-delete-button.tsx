"use client";

import { LucideLoaderCircle, LucideLogOut } from "lucide-react";
import { redirect, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useConfirmDialog } from "@/components/confirm-dialog";
import { Button } from "@/components/ui/button";
import { signInPath } from "@/paths";
import { checkMembershipCount } from "../actions/check-membership-count";
import { deleteMembership } from "../actions/delete-membership";
import { getOrganizationsByUser } from "@/features/organization/queries/get-organizations-by-user";

type MembershipDeleteButtonProps = {
  userId: string;
  organizationId: string;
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

const MembershipDeleteButton = ({
  userId,
  organizationId,
  title,
  description,
  cancelButton,
  titleForce,
  descriptionForce,
  toastDeletingForce,
  submitButtonForce,
  submitButton,
  toastDeleting,
}: MembershipDeleteButtonProps) => {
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

export { MembershipDeleteButton };
