"use client";

import { LucideLoaderCircle, LucideTrash } from "lucide-react";
import { useConfirmDialog } from "@/components/confirm-dialog";
import { Button } from "@/components/ui/button";
import { deleteComment } from "../actions/delete-comments";

type ComponentDeleteFormProps = {
  commentId: string;
  onDeleteComment?: (id: string) => void;
  title: string;
  description: string;
  toastDeleting: string;
  cancelButton: string;
  submitButton: string;
};

const CommentDeleteButton = ({
  commentId,
  onDeleteComment,
  title,
  description,
  toastDeleting,
  cancelButton,
  submitButton,
}: ComponentDeleteFormProps) => {
  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteComment.bind(null, commentId),
    trigger: (isPending) => (
      <Button variant="outline" size="icon">
        {isPending ? (
          <>
            <LucideLoaderCircle className="w-4 h-4 animate-spin"></LucideLoaderCircle>
          </>
        ) : (
          <LucideTrash className="w-4 h-4"></LucideTrash>
        )}
      </Button>
    ),
    onSuccess: () => {
      console.log("DEEEEEEEEEEEEEEEEEEEELTED");
      onDeleteComment?.(commentId);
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

export { CommentDeleteButton };
