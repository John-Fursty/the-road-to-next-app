"use server";

import { getTranslations } from "next-intl/server";
import { toActionState } from "@/components/form/utils/to-action-state";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { getOrganizationsByUser } from "@/features/organization/queries/get-organizations-by-user";
import { prisma } from "@/lib/prisma";
import { membershipsPath, signInPath } from "@/paths";
import { getMemberships } from "../queries/get-memberships";

export const deleteMembership = async ({
  userId,
  organizationId,
}: {
  userId: string;
  organizationId: string;
}) => {
  const t = await getTranslations("ActionState");

  const { user } = await getAuthOrRedirect();

  const organizations = await getOrganizationsByUser(userId);

  const membershipsCount = organizations.length;

  console.log(organizationId);

  const memberships = await getMemberships(organizationId);

  // Check if it's the last membership

  const isLastMembership = (memberships ?? []).length === 1;

  if (isLastMembership) {
    return toActionState("ERROR", t("ErrorDeleteMembershipLastAdmin"));
  }

  // Check is membership exists

  const targetMembership = (memberships ?? []).find(
    (membership) => membership.userId == userId,
  );

  if (!targetMembership) {
    return toActionState("ERROR", t("ErrorDeleteMembershipNotFound"));
  }

  // Check if user is deleting last admin

  const adminMemberships = (memberships ?? []).filter(
    (membership) =>
      membership.membershipRole === "ADMIN" ||
      membership.membershipRole === "HEADADMIN",
  );

  const removesAdmin =
    targetMembership.membershipRole === "ADMIN" ||
    targetMembership.membershipRole === "HEADADMIN";

  const isLastAdmin = adminMemberships.length <= 1;

  if (removesAdmin && isLastAdmin) {
    return toActionState("ERROR", t("ErrorDeleteMembershipLastAdmin"));
  }

  // Check if user is authorized

  const myMembership = (memberships ?? []).find(
    (membership) => membership.userId === user?.id,
  );

  const isMyself = user.id === userId;
  const isAdmin =
    myMembership?.membershipRole === "ADMIN" ||
    myMembership?.membershipRole === "HEADADMIN";

  if (!isAdmin && !isMyself) {
    return toActionState("ERROR", t("ErrorDeleteMembershipNotAdmin"));
  }

  if (membershipsCount == 1) {
    await prisma.user.delete({
      where: {
        id: userId,
      },
    });

    return toActionState(
      "SUCCESS",
      isMyself ? t("SuccessDeleteMembership") : t("SuccessLeaveOrganization"),
    );
  }

  // Okay: Everything checked ...

  await prisma.membership.delete({
    where: {
      membershipId: {
        userId,
        organizationId,
      },
    },
  });

  // revalidatePath(membershipsPath(organizationId));

  return toActionState(
    "SUCCESS",
    isMyself ? t("SuccessDeleteMembership") : t("SuccessLeaveOrganization"),
  );
};
