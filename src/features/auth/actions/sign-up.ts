"use server";

import { hash } from "@node-rs/argon2";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import z from "zod";
import { deleteCookieByKey, getCookieByKey } from "@/actions/cookies";
import {
  ActionState,
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { Prisma } from "@/generated/prisma/client";
import { inngest } from "@/lib/inngest";
import { lucia } from "@/lib/lucia";
import { prisma } from "@/lib/prisma";
import { emailVerificationPath, organizationsPath } from "@/paths";
import { generateEmailVerificationCode } from "../utils/generate-email-verification-code";

const signUpScheme = z
  .object({
    username: z
      .string()
      .min(1)
      .max(191)
      .refine(
        (value) => !value.includes(" "),
        "Username cannot contain spaces",
      ),
    email: z.email({
      pattern:
        /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_+\-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i,
    }),
    password: z.string().min(6).max(191),
    confirmPassword: z.string().min(6).max(191),
  })
  .superRefine(({ password, confirmPassword }, ctx) => {
    if (password !== confirmPassword) {
      ctx.addIssue({
        code: "custom",
        message: "Passwords do not match",
        path: ["confirmPassword"],
      });
    }
  });

export const signUp = async (
  _actionate: ActionState,
  formData: FormData,
  organizationId?: string,
) => {
  const t = await getTranslations("ActionState");

  try {
    const invitationEmail = await getCookieByKey("invitation_email");

    const { username, email, password } = signUpScheme.parse(
      Object.fromEntries(formData),
    );

    if (!invitationEmail || invitationEmail !== email) {
      if (!organizationId) {
        return toActionState("ERROR", t("ErrorNotInvitation"));
      }
    }

    // console.log(username, email, password);

    const passwordHash = await hash(password);
    let user;

    if (organizationId) {
      user = await prisma.user.create({
        data: {
          username,
          email,
          passwordHash,
          emailVerified: true,
        },
      });
    } else {
      user = await prisma.user.create({
        data: {
          username,
          email,
          passwordHash,
        },
      });
    }

    if (organizationId) {
      const existing = await prisma.membership.findUnique({
        where: {
          membershipId: {
            userId: user.id,
            organizationId: organizationId,
          },
        },
      });
      if (!existing) {
        await prisma.membership.create({
          data: {
            userId: user.id,
            organizationId: organizationId,
            membershipRole: "MEMBER",
            isActive: true,
          },
        });
      }
    }

    const invitations = await prisma.invitation.findMany({
      where: {
        email,
      },
    });

    if (invitations.length == 1) {
      await prisma.$transaction([
        prisma.invitation.deleteMany({
          where: {
            email,
          },
        }),

        prisma.membership.createMany({
          data: invitations.map((invitation) => ({
            organizationId: invitation.organizationId,
            userId: user.id,
            membershipRole: "MEMBER",
            isActive: true,
          })),
        }),
      ]);
    } else {
      await prisma.$transaction([
        prisma.invitation.deleteMany({
          where: {
            email,
          },
        }),

        prisma.membership.createMany({
          data: invitations.map((invitation) => ({
            organizationId: invitation.organizationId,
            userId: user.id,
            membershipRole: "MEMBER",
            isActive: false,
          })),
        }),
      ]);

      const firstMembership = await prisma.membership.findFirst({
        where: {
          userId: user.id,
        },
      });

      if (firstMembership) {
        await prisma.membership.update({
          where: {
            membershipId: {
              userId: firstMembership.userId,
              organizationId: firstMembership.organizationId,
            },
          },
          data: {
            isActive: true,
          },
        });
      }
    }

    await inngest.send({
      name: "app/auth.sign-up",
      data: { userId: user.id },
    });

    // const sessionToken = generateRandomToken();
    // const session = await lucia.createSession(sessionToken, user.id);
    // const sessionCookie = lucia.createSessionCookie(session.id);

    // const cookieStore = await cookies();

    // cookieStore.set(
    //   sessionCookie.name,
    //   sessionCookie.value,
    //   sessionCookie.attributes,
    // );

    if (!organizationId) {
      const session = await lucia.createSession(user.id, {});
      const sessionCookie = lucia.createSessionCookie(session.id);

      const cookieStore = await cookies();

      cookieStore.set(
        sessionCookie.name,
        sessionCookie.value,
        sessionCookie.attributes,
      );

      await deleteCookieByKey("invitation_email");
    }
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code == "P2002"
    ) {
      return toActionState(
        "ERROR",
        "Either email or username is already in use",
        formData,
      );
    }

    return fromErrorToAction(error, formData);
  }

  if (organizationId) {
    redirect(organizationsPath());
  }

  redirect(emailVerificationPath());
};
