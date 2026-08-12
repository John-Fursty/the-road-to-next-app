"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import z from "zod";
import {
  ActionState,
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { lucia } from "@/lib/lucia";
import { prisma } from "@/lib/prisma";
import { emailVerificationPath, ticketsPath } from "@/paths";
import { verifyPasswordHash } from "@/features/password/utils/hash-and-verify";
import { getTranslations } from "next-intl/server";

const signInScheme = z.object({
  email: z.email(),
  password: z.string().min(6).max(191),
});

export const signIn = async (_actionate: ActionState, formData: FormData) => {
  const t = await getTranslations("auth");

  let user;

  try {
    const { email, password } = signInScheme.parse(
      Object.fromEntries(formData),
    );

    user = await prisma.user.findUnique({
      where: { email },
    });

    const validPassword = await verifyPasswordHash(
      user ? user.passwordHash : "$argon",
      password,
    );

    if (!user || !validPassword) {
      return toActionState("ERROR", t("errorInvalid"), formData);
    }

    const session = await lucia.createSession(user.id, {});
    const sessionCookie = lucia.createSessionCookie(session.id);

    const cookieStore = await cookies();

    cookieStore.set(
      sessionCookie.name,
      sessionCookie.value,
      sessionCookie.attributes,
    );
  } catch (error) {
    return fromErrorToAction(error, formData);
  }

  if (user.emailVerified) {
    redirect(ticketsPath());
  } else {
    redirect(emailVerificationPath());
  }
};
