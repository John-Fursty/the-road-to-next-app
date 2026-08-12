import { useTranslations } from "next-intl";
import { CardCompact } from "@/components/card-compact";
import { PasswordForgotForm } from "@/features/password/components/password-forgot-form";

const PasswordForgotPage = () => {
  const t = useTranslations("Pages.PasswordForgot");

  return (
    <>
      <div className="flex flex-col justify-center items-center flex-1">
        <CardCompact
          title={t("Title")}
          description={
            t("Description") ||
            "Enter your email address to reset your password"
          }
          className="w-full max-w-105 fade-in-from-top"
          content={
            <PasswordForgotForm
              placeholder={t("Email")}
              label={t("SendEmailLabel")}
            />
          }
        />
      </div>
    </>
  );
};

export default PasswordForgotPage;
