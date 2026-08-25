"use server";

import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import z from "zod";
import { setCookieByKey } from "@/actions/cookies";
import {
  ActionState,
  fromErrorToAction,
} from "@/components/form/utils/to-action-state";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { prisma } from "@/lib/prisma";
import {
  membershipsPath,
  signInPath,
  ticketsByOrganizationPath,
} from "@/paths";

const createOrganizationSchema = z.object({
  name: z.string().min(1).max(191),
});

export const createOrganization = async (
  _actionate: ActionState,
  formData: FormData,
) => {
  const t = await getTranslations("Components");
  const t2 = await getTranslations("Components.Organization");

  const { user, activeOrganization } = await getAuthOrRedirect();

  const isAdmin =
    activeOrganization?.membershipByUser.membershipRole === "ADMIN" ||
    activeOrganization?.membershipByUser.membershipRole === "HEADADMIN";

  if (!isAdmin) {
    redirect(signInPath());
  }

  let organization = { id: "Prisma" };

  try {
    const data = createOrganizationSchema.parse({
      name: formData.get("name"),
    });

    await prisma.$transaction(async (tx) => {
      organization = await tx.organization.create({
        data: {
          ...data,
          memberships: {
            create: {
              userId: user.id,
              isActive: true,
              membershipRole: "HEADADMIN",
            },
          },
        },
      });

      await tx.membership.updateMany({
        where: {
          userId: user.id,
          organizationId: {
            not: organization.id,
          },
        },
        data: {
          isActive: false,
        },
      });
    });
  } catch (error) {
    return fromErrorToAction(error);
  }

  await setCookieByKey(
    "toast",
    `<a href=${membershipsPath(organization?.id)}>${t2("Organization")}</a> ${t("Created")}`,
  );
  redirect(ticketsByOrganizationPath());
};
