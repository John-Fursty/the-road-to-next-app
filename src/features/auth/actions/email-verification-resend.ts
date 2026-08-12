"use server";

import { getTranslations } from "next-intl/server";
import {
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { sendEmailVerification } from "../emails/send-email-verification";
import { getAuthOrRedirect } from "../queries/get-auth-or-redirect";
import { canResendVerificationEmail } from "../utils/can-resend-verification-email";
import { generateEmailVerificationCode } from "../utils/generate-email-verification-code";

export const emailVerificationResend = async () => {
  const t = await getTranslations("Email");
  const { user } = await getAuthOrRedirect({
    checkEmailVerified: false,
    checkOrganization: false,
    checkActiveOrganization: false,
  });

  try {
    const canResend = await canResendVerificationEmail(user.id);

    if (!canResend) {
      return toActionState("ERROR", t("errorResend"));
    }
    const verificationCode = await generateEmailVerificationCode(
      user.id,
      user.email,
    );

    const result = await sendEmailVerification(
      user.username,
      user.email,
      verificationCode,
    );

    console.log(verificationCode); // TODO: remove after validated email will be integrited

    if (result.error) {
      return toActionState("ERROR", t("errorToSend"));
    }
  } catch (error) {
    return fromErrorToAction(error);
  }

  return toActionState("SUCCESS", t("successToSend"));
};
