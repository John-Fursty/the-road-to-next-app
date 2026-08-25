"use server";

import { getTranslations } from "next-intl/server";
import {
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect";
import { prisma } from "@/lib/prisma";
import { getOrganizationsByUser } from "../queries/get-organizations-by-user";

export const deleteOrganization = async (organizationId: string) => {
  const t = await getTranslations("ActionState");

  const { user } = await getAdminOrRedirect(organizationId);

  const organizations = await getOrganizationsByUser();

  const membershipsCount = organizations.length;

  const canDelete = organizations.some((organization) => {
    return organization.id === organizationId;
  });

  if (!canDelete) {
    return toActionState("ERROR", t("ErrorDeleteOrganizationNotMember"));
  }

  try {
    if (membershipsCount == 1) {
      await prisma.organization.delete({
        where: {
          id: organizationId,
        },
      });

      await prisma.user.delete({
        where: {
          id: user.id,
        },
      });

      return toActionState(
        "SUCCESS",
        user.id ? t("SuccessDeleteMembership") : t("SuccessDeleteOrganization"),
      );
    }

    await prisma.organization.delete({
      where: {
        id: organizationId,
      },
    });
  } catch (error) {
    return fromErrorToAction(error);
  }

  return toActionState("SUCCESS", t("SuccessDeleteOrganization"));
};
