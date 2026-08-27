import { LucideArrowUpRightFromSquare } from "lucide-react";
import Link from "next/link";
import { Attachment } from "@/generated/prisma/client";
import { attachmentDownoloadPath } from "@/paths";
import { PDFViewer } from "./attachment-pdf-preview";
import { useTranslations } from "next-intl";

type AttachmentItemProps = {
  attachment: Attachment;
  buttons: React.ReactNode[];
  isAdmin?: boolean;
};

const AttachmentItem = ({
  attachment,
  buttons,
  isAdmin,
}: AttachmentItemProps) => {
  const t = useTranslations("Attachments");
  let href = "#";

  if (isAdmin) {
    href = attachmentDownoloadPath(attachment.id);
  }

  return (
    <>
      <div className="flex justify-between items-center">
        <Link
          className="flex gap-x-2 items-center text-sm truncate"
          href={href}
        >
          <LucideArrowUpRightFromSquare className="w-4 h-4" />
          {attachment.name}
        </Link>
        {buttons}
      </div>
      {attachment.fileType == "pdf" && attachment.entity == "TICKET" ? (
        <PDFViewer
          url={attachmentDownoloadPath(attachment.id)}
          ErrorLoadingPDF={t("ErrorLoadingPDF")}
          FailLoadPdf={t("FailLoadPdf")}
          Previous={t("Previous")}
          Next={t("Next")}
          PageFirst={t("PageFirst")}
          PageSecond={t("PageSecond")}
        />
      ) : null}
    </>
  );
};

export { AttachmentItem };
