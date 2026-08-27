import { Attachment } from "@/generated/prisma/client";
import { AttachmentItem } from "./attachment-item";

type AttachmentListProps = {
  attachments: Attachment[];
  buttons: (id: string) => React.ReactNode[];
  isAdmin?: boolean;
};

const AttachmentList = ({
  attachments,
  buttons,
  isAdmin,
}: AttachmentListProps) => {
  return (
    <div className="mx-2 flex flex-col gap-y-2 mb-4">
      {attachments.map((attachment) => (
        <AttachmentItem
          key={attachment.id}
          attachment={attachment}
          buttons={buttons(attachment.id)}
          isAdmin={isAdmin}
        />
      ))}
    </div>
  );
};

export { AttachmentList };
