import { getTranslations } from "next-intl/server";
import EmailVerification from "@/emails/auth/email-verification";
import { resend } from "@/lib/resend";

export const sendEmailVerification = async (
  username: string,
  email: string,
  veridicationCode: string,
) => {
  const t = await getTranslations("auth");

  return await resend.emails.send({
    from: "no-reply@app.rybachonak-informatics.by",
    to: email,
    subject: t("emailResend"),
    react: <EmailVerification toName={username} code={veridicationCode} />,
  });
};
