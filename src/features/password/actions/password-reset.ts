"use server";

import z from "zod";
import {
  ActionState,
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { signInPath } from "@/paths";
import { redirect } from "next/navigation";
import { setCookieByKey } from "@/actions/cookies";
import { hashToken } from "@/utils/crypto";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "../utils/hash-and-verify";
import { getTranslations } from "next-intl/server";

export const passwordReset = async (
  tokenId: string,
  _actionate: ActionState,
  formData: FormData,
) => {
  const t = await getTranslations("ActionState");

  const passwordResetScheme = z
    .object({
      password: z.string().min(6).max(191),
      confirmPassword: z.string().min(6).max(191),
    })
    .superRefine(({ password, confirmPassword }, ctx) => {
      if (password !== confirmPassword) {
        ctx.addIssue({
          code: "custom",
          message: t("PasswordDoNotMatch"),
          path: ["confirmPassword"],
        });
      }
    });

  try {
    const { password } = passwordResetScheme.parse({
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    });

    const tokenHash = hashToken(tokenId);

    const passwordResetToken = await prisma.passwordResetToken.findUnique({
      where: { tokenHash },
    });

    if (passwordResetToken) {
      await prisma.passwordResetToken.delete({
        where: { tokenHash },
      });
    }

    if (
      !passwordResetToken ||
      Date.now() > passwordResetToken.expiresAt.getTime()
    ) {
      return toActionState("ERROR", t("ErrorVerificationToken"), formData);
    }

    await prisma.session.deleteMany({
      where: {
        userId: passwordResetToken.userId,
      },
    });

    const passwordHash = await hashPassword(password);

    await prisma.user.update({
      where: { id: passwordResetToken.userId },
      data: { passwordHash },
    });
  } catch (error) {
    return fromErrorToAction(error, formData);
  }

  await setCookieByKey("toast", t("SuccessResetPasword"));
  redirect(signInPath());
};
