"use server";

import { revalidatePath } from "next/cache";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { prisma } from "@/lib/prisma";
import { usefulTicketsPath } from "@/paths";
import { getTranslations } from "next-intl/server";
import { toActionState } from "@/components/form/utils/to-action-state";

export const deleteResource = async (id: string) => {
  const t = await getTranslations("ActionState");
  const { activeOrganization } = await getAuthOrRedirect();

  const isAdmin =
    activeOrganization?.membershipByUser.membershipRole == "ADMIN" ||
    activeOrganization?.membershipByUser.membershipRole == "HEADADMIN";

  if (!isAdmin) {
    return toActionState("ERROR", t("ErrorNotAuthorized"));
  }
  if (!id) {
    return toActionState("ERROR", t("ErrorNotResourceId"));
  }

  await prisma.resourceLink.delete({
    where: { id },
  });

  revalidatePath(usefulTicketsPath());
};
