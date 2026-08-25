"use server";

import { revalidatePath } from "next/cache";
import { getTranslations } from "next-intl/server";
import { toActionState } from "@/components/form/utils/to-action-state";
import { MembershipRole } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import { membershipsPath } from "@/paths";
import { getAdminOrRedirect } from "../queries/get-admin-or-redirect";
import { getMemberships } from "../queries/get-memberships";

export const updateMembershipRole = async ({
  userId,
  organizationId,
  membershipRole,
}: {
  userId: string;
  organizationId: string;
  membershipRole: MembershipRole;
}) => {
  const t = await getTranslations("ActionState");

  await getAdminOrRedirect(organizationId);

  const memberships = await getMemberships(organizationId);

  // Check is membership exists

  const targetMembership = (memberships ?? []).find(
    (membership) => membership.userId === userId,
  );

  if (!targetMembership) {
    return toActionState("ERROR", t("ErrorDeleteMembershipNotFound"));
  }

  // Check if last admin

  const adminMemberships = (memberships ?? []).filter(
    (membership) =>
      membership.membershipRole === "ADMIN" ||
      membership.membershipRole === "HEADADMIN",
  );

  const removesAdmin = targetMembership.membershipRole === "ADMIN";
  const removesHeadAdmin = targetMembership.membershipRole === "HEADADMIN";

  const isLastAdmin = adminMemberships.length <= 1;

  if (removesHeadAdmin) {
    return toActionState("ERROR", t("ErrorUpdateMembershipDeleteHeadAdmin"));
  }

  if (removesAdmin && isLastAdmin) {
    return toActionState("ERROR", t("ErrorDeleteOrganizationLast"));
  }

  // Okay: Everything checked ...

  await prisma.membership.update({
    where: {
      membershipId: {
        userId,
        organizationId,
      },
    },
    data: {
      membershipRole,
    },
  });

  revalidatePath(membershipsPath(organizationId));

  return toActionState("SUCCESS", t("SuccessRolePermission"));
};
