"use server";

import {
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { prisma } from "@/lib/prisma";
import { getOrganizationsByUser } from "../queries/get-organizations-by-user";
import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect";
import { getTranslations } from "next-intl/server";

export const deleteOrganization = async (organizationId: string) => {
  const t = await getTranslations("ActionState");

  await getAdminOrRedirect(organizationId);

  const organizations = await getOrganizationsByUser();

  const canDelete = organizations.some((organization) => {
    return organization.id === organizationId;
  });

  if (!canDelete) {
    return toActionState("ERROR", t("ErrorDeleteOrganizationNotMember"));
  }

  try {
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
