"use server";

import { revalidatePath } from "next/cache";
import { getTranslations } from "next-intl/server";
import {
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { prisma } from "@/lib/prisma";
import { organizationsPath } from "@/paths";
import { getOrganizationsByUser } from "../queries/get-organizations-by-user";

export const switchOrganization = async (organizationId: string) => {
  const t = await getTranslations("ActionState");

  const { user } = await getAuthOrRedirect({ checkActiveOrganization: false });

  try {
    const organizations = await getOrganizationsByUser();

    const canSwitch = organizations.some(
      (organization) => organization.id === organizationId,
    );

    if (!canSwitch) {
      return toActionState("ERROR", t("ErrorDeleteOrganizationNotMember"));
    }

    await prisma.$transaction([
      prisma.membership.updateMany({
        where: {
          userId: user.id,
          organizationId: {
            not: organizationId,
          },
        },
        data: {
          isActive: false,
        },
      }),

      prisma.membership.update({
        where: {
          membershipId: {
            organizationId,
            userId: user.id,
          },
        },
        data: {
          isActive: true,
        },
      }),
    ]);
  } catch (error) {
    fromErrorToAction(error);
  }

  revalidatePath(organizationsPath());

  return toActionState("SUCCESS", t("SuccessSwitchOrganization"));
};
