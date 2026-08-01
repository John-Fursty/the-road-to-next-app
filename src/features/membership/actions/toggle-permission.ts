"use server";

import { prisma } from "@/lib/prisma";
import { getAdminOrRedirect } from "../queries/get-admin-or-redirect";
import { revalidatePath } from "next/cache";
import { membershipsPath } from "@/paths";
import { toActionState } from "@/components/form/utils/to-action-state";
import { PermissionKey } from "../types";
import { getTranslations } from "next-intl/server";

export const togglePermission = async ({
  userId,
  organizationId,
  permissionKey,
}: {
  userId: string;
  organizationId: string;
  permissionKey: PermissionKey;
}) => {
  const t = await getTranslations("ActionState");

  await getAdminOrRedirect(organizationId);

  const where = {
    membershipId: {
      userId,
      organizationId,
    },
  };

  const membership = await prisma.membership.findUnique({
    where,
  });

  if (!membership) {
    return toActionState("ERROR", t("ErrorDeleteMembershipNotFound"));
  }

  await prisma.membership.update({
    where,
    data: {
      [permissionKey]: membership[permissionKey] === true ? false : true,
    },
  });

  revalidatePath(membershipsPath(organizationId));

  return toActionState("SUCCESS", t("SuccessChangePermission"));
};
