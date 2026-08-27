"use server";

import { revalidatePath } from "next/cache";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { prisma } from "@/lib/prisma";
import { usefulTicketsPath } from "@/paths";
import { getTranslations } from "next-intl/server";
import { toActionState } from "@/components/form/utils/to-action-state";
import { deleteLogo } from "@/lib/blob";

export const deleteResource = async (resourceId: string) => {
  const t = await getTranslations("ActionState");
  const { activeOrganization } = await getAuthOrRedirect();

  const isAdmin =
    activeOrganization?.membershipByUser.membershipRole == "ADMIN" ||
    activeOrganization?.membershipByUser.membershipRole == "HEADADMIN";

  if (!isAdmin) {
    return toActionState("ERROR", t("ErrorNotAuthorized"));
  }

  if (!resourceId) {
    return toActionState("ERROR", t("ErrorNotResourceId"));
  }

  const resource = await prisma.resourceLink.findUnique({
    where: { id: resourceId },
  });

  if (!resource) {
    return toActionState("ERROR", t("ErrorNotResourceId"));
  }

  if (resource.logo) {
    await deleteLogo(resource.logo);
  }

  await prisma.resourceLink.delete({
    where: { id: resourceId },
  });

  revalidatePath(usefulTicketsPath());
};
