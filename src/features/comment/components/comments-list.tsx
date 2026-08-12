import { useTranslations } from "next-intl";
import { AttachmentDeleteButton } from "@/features/attachments/components/attachment-delete-button";
import { AttachmentList } from "@/features/attachments/components/attachment-list";
import { CommentWithMetadata } from "../types";
import { CommentDeleteButton } from "./comment-delete-button";
import { CommentItem } from "./comment-item";

type CommentListProps = {
  comments: CommentWithMetadata[];
  onDeleteComment: (id: string) => Promise<void>;
  onCreateAttachment?: () => void;
  onDeleteAttachment?: (id: string) => void;
  isAdmin: boolean;
};

const CommentList = ({
  comments,
  onDeleteComment,
  onDeleteAttachment,
  isAdmin,
}: CommentListProps) => {
  const t = useTranslations("ConfirmDialog");
  const t2 = useTranslations("Attachments");

  return (
    <>
      {comments.map((comment) => {
        const commentDeleteButton = (
          <CommentDeleteButton
            key="1"
            commentId={comment.id}
            onDeleteComment={onDeleteComment}
            title={t("Title")}
            description={t("Description")}
            toastDeleting={t("SubmitButton")}
            cancelButton={t("CancelButton")}
            submitButton={t("ToastDeleting")}
          />
        );

        const buttons = [
          ...(comment.isOwner || isAdmin ? [commentDeleteButton] : []),
        ];

        const sections = [];

        if (comment.attachments.length) {
          sections.push({
            label: t2("Title"),
            content: (
              <AttachmentList
                attachments={comment.attachments}
                buttons={(attachmentId) => [
                  ...(comment.isOwner || isAdmin
                    ? [
                        <AttachmentDeleteButton
                          key="0"
                          id={attachmentId}
                          onDeleteAttachment={onDeleteAttachment}
                          title={t("Title")}
                          description={t("Description")}
                          toastDeleting={t("SubmitButton")}
                          cancelButton={t("CancelButton")}
                          submitButton={t("ToastDeleting")}
                        />,
                      ]
                    : []),
                ]}
              />
            ),
          });
        }

        return (
          <CommentItem
            key={comment.id}
            comment={comment}
            sections={sections}
            buttons={buttons}
          />
        );
      })}
    </>
  );
};

export { CommentList };
