"use server";

import { getTranslations } from "next-intl/server";
import z from "zod";
import {
  ActionState,
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { inngest } from "@/lib/inngest";
import { prisma } from "@/lib/prisma";
import { generatePasswordResetLink } from "../utils/generate-password-reset";
import { verifyPasswordHash } from "../utils/hash-and-verify";

const passwordChangeScheme = z.object({
  password: z.string().min(6).max(191),
});

export const passwordChange = async (
  _actionate: ActionState,
  formData: FormData,
) => {
  const t = await getTranslations("ActionState");

  const auth = await getAuthOrRedirect();

  try {
    const { password } = passwordChangeScheme.parse({
      password: formData.get("password"),
    });

    const user = await prisma.user.findUnique({
      where: { username: auth.user.username },
    });

    if (!user) {
      // we should never reach this return statement
      // but it's just in case
      return toActionState("ERROR", t("ErrorIncorrectEmail"), formData);
    }

    const validPassword = await verifyPasswordHash(
      auth.user.passwordHash,
      password,
    );

    if (!validPassword) {
      return toActionState("ERROR", t("ErrorIncorrectPassword"), formData);
    }

    const passwordResetLink = await generatePasswordResetLink(auth.user.id);

    await inngest.send({
      name: "app/password.password-reset",
      data: { userId: user.id },
    });

    console.log(passwordResetLink);
  } catch (error) {
    return fromErrorToAction(error, formData);
  }

  return toActionState("SUCCESS", t("SuccessPasswordResetLink"));
};
