import { CardCompact } from "@/components/card-compact";
import { EmailVerificationForm } from "@/features/auth/components/email-verification-form";
import { EmailVerificationResendForm } from "@/features/auth/components/email-verification-resend-form";
import { useTranslations } from "next-intl";

const EmailVerificationPage = () => {
  const t = useTranslations("Pages.EmailVerification");
  const t2 = useTranslations("Components");

  return (
    <>
      <div className="flex flex-col justify-center items-center flex-1">
        <CardCompact
          title={t("Title")}
          description={t("Description")}
          className="w-full max-w-105 fade-in-from-top"
          content={
            <div className="flex flex-col gap-y-2">
              <EmailVerificationForm label={t2("SubmitForEmail")} />
              <EmailVerificationResendForm label={t2("SubmitForResendEmail")} />
            </div>
          }
        />
      </div>
    </>
  );
};

export default EmailVerificationPage;
