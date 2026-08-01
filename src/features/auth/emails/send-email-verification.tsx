import EmailVerification from "@/emails/auth/email-verification";
import { resend } from "@/lib/resend";
import { getTranslations } from "next-intl/server";

export const sendEmailVerification = async (
  username: string,
  email: string,
  veridicationCode: string,
) => {
  const t = await getTranslations("auth");

  return await resend.emails.send({
    from: "no-reply@app.road-to-nest-app.com",
    to: email,
    subject: t("emailResend"),
    react: <EmailVerification toName={username} code={veridicationCode} />,
  });
};
