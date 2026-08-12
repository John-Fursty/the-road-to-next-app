import { getTranslations } from "next-intl/server";
import EmailInvitation from "@/emails/invitation/email-invitation";
import { resend } from "@/lib/resend";

export const sendEmailInvitation = async (
  username: string,
  organizationName: string,
  email: string,
  emailInvitationLink: string,
) => {
  const t = await getTranslations("auth");

  return await resend.emails.send({
    from: "no-reply@app.rybachonak-informatics.by",
    to: email,
    subject: `${t("invitationResendFirst")} ${organizationName} ${t("invitationResendSecond")}`,
    react: (
      <EmailInvitation
        fromUser={username}
        fromOrganization={organizationName}
        url={emailInvitationLink}
      />
    ),
  });
};
