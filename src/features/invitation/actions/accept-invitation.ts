"use server";

import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { setCookieByKey } from "@/actions/cookies";
import {
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { prisma } from "@/lib/prisma";
import {
  organizationsPath,
  signInPath,
  signUpPath,
  ticketPath,
  ticketsPath,
} from "@/paths";
import { hashToken } from "@/utils/crypto";

export const acceptInvitation = async (tokenId: string) => {
  const t = await getTranslations("ActionState");
  try {
    const tokenHash = hashToken(tokenId);

    const invitation = await prisma.invitation.findUnique({
      where: {
        tokenHash,
        status: "PENDING",
      },
    });

    if (!invitation) {
      return toActionState("ERROR", t("ErrorInvitationToken"));
    }

    const user = await prisma.user.findUnique({
      where: {
        email: invitation.email,
      },
      include: {
        memberships: true,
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

      await setCookieByKey("toast", t("SuccessInvitation"), "SHORT");

      redirect(ticketsPath());
      // redirect(organizationsPath());
    } else {
      await prisma.invitation.update({
        where: {
          tokenHash,
        },
        data: {
          status: "ACCEPTED_WITHOUT_ACCOUNT",
        },
      });
      await setCookieByKey("toast", t("SuccessInvitation"), "SHORT");
      await setCookieByKey("invitation_email", invitation.email, "SHORT");

      redirect(signUpPath());
    }
  } catch (error) {
    if (error instanceof Error && error.message === "NEXT_REDIRECT") {
      throw error;
    }

    return fromErrorToAction(error);
  }
};
