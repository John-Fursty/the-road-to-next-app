import EmailPasswordReset from "@/emails/password/email-password-reset";
import { resend } from "@/lib/resend";
import { getTranslations } from "next-intl/server";

export const sendEmailPasswordReset = async (
  username: string,
  email: string,
  passwordResetLink: string,
) => {
  const t = await getTranslations("SendEmailPasswordReset");

  return await resend.emails.send({
    from: "no-reply@app.rybachonak-informatics.by",
    to: email,
    subject: t("subject"),
    react: <EmailPasswordReset toName={username} url={passwordResetLink} />,
  });
};
