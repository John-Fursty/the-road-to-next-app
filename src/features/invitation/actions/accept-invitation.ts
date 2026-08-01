"use server";

import { setCookieByKey } from "@/actions/cookies";
import {
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { prisma } from "@/lib/prisma";
import { signInPath } from "@/paths";
import { hashToken } from "@/utils/crypto";
import { getTranslations } from "next-intl/server";
import { redirect } from "next/navigation";

export const acceptInvitation = async (tokenId: string) => {
  const t = await getTranslations("ActionState");
  try {
    const tokenHash = hashToken(tokenId);

    const invitation = await prisma.invitation.findUnique({
      where: {
        tokenHash,
      },
    });

    if (!invitation) {
      return toActionState("ERROR", t("ErrorInvitationToken"));
    }

    const user = await prisma.user.findUnique({
      where: {
        email: invitation.email,
      },
    });

    if (user) {
      await prisma.$transaction([
        prisma.invitation.delete({
          where: {
            tokenHash,
          },
        }),
        prisma.membership.create({
          data: {
            organizationId: invitation.organizationId,
            userId: user.id,
            membershipRole: "MEMBER",
            isActive: false,
          },
        }),
      ]);
    } else {
      await prisma.invitation.update({
        where: {
          tokenHash,
        },
        data: {
          status: "ACCEPTED_WITHOUT_ACCOUNT",
        },
      });
    }
  } catch (error) {
    return fromErrorToAction(error);
  }

  await setCookieByKey("toast", t("SuccessInvitation"));
  redirect(signInPath());
};
