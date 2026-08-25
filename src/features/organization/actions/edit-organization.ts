"use server";

import { revalidatePath } from "next/cache";
import { getTranslations } from "next-intl/server";
import {
  ActionState,
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { prisma } from "@/lib/prisma";
import { membershipsPath } from "@/paths";

type EditOrganizationParams = {
  organizationId: string;
  name: string;
};

export const editOrganization = async ({
  organizationId,
  name,
}: EditOrganizationParams): Promise<ActionState> => {
  const t = await getTranslations("Components");
  const t2 = await getTranslations("Components.Organization");
  const t3 = await getTranslations("ActionState");

  try {
    const { user, activeOrganization } = await getAuthOrRedirect();

    const isAdmin =
      activeOrganization?.membershipByUser.membershipRole === "ADMIN" ||
      activeOrganization?.membershipByUser.membershipRole === "HEADADMIN";

    if (!isAdmin) {
      return toActionState("ERROR", t3("ErrorNotAuthorized"));
    }

    if (!organizationId || !name || name.length < 1 || name.length > 191) {
      return toActionState("ERROR", t3("ErrorInvalidClassName"));
    }

    const membership = await prisma.membership.findFirst({
      where: {
        userId: user.id,
        organizationId: organizationId,
        membershipRole: {
          in: ["ADMIN", "HEADADMIN"],
        },
      },
    });

    if (!membership) {
      return toActionState("ERROR", t3("ErrorNotAuthorized"));
    }

    await prisma.organization.update({
      where: {
        id: organizationId,
      },
      data: {
        name: name,
      },
    });

    revalidatePath(membershipsPath(organizationId));

    return toActionState("SUCCESS", `${t2("Organization")} ${t("Updated")}`);
  } catch (error) {
    return fromErrorToAction(error);
  }
};
