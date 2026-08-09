import { CommentWithMetadata } from "../types";
import { CommentDeleteButton } from "./comment-delete-button";
import { CommentItem } from "./comment-item";
import { AttachmentList } from "@/features/attachments/components/attachment-list";
import { AttachmentDeleteButton } from "@/features/attachments/components/attachment-delete-button";
import { useTranslations } from "next-intl";

type CommentListProps = {
  comments: CommentWithMetadata[];
  onDeleteComment: (id: string) => Promise<void>;
  onCreateAttachment?: () => void;
  onDeleteAttachment?: (id: string) => void;
};

const CommentList = ({
  comments,
  onDeleteComment,
  onDeleteAttachment,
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

        const buttons = [...(comment.isOwner ? [commentDeleteButton] : [])];

        const sections = [];

        if (comment.attachments.length) {
          sections.push({
            label: t2("Title"),
            content: (
              <AttachmentList
                attachments={comment.attachments}
                buttons={(attachmentId) => [
                  ...(comment.isOwner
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
