"use server";

import z from "zod";
import {
  ActionState,
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { prisma } from "@/lib/prisma";
import { getTranslations } from "next-intl/server";
import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect";

const profileChangeScheme = z.object({
  name: z.string().min(2).max(40),
});

export const profileChange = async (
  _actionate: ActionState,
  formData: FormData,
) => {
  const t = await getTranslations("ActionState");

  const auth = await getAuthOrRedirect();
  const organizationId =
    auth.activeOrganization?.membershipByUser.organizationId;

  if (organizationId) {
    await getAdminOrRedirect(organizationId);
  } else {
    return toActionState("ERROR", t("ErrorNotAuthorized"));
  }

  try {
    const { name } = profileChangeScheme.parse({
      name: formData.get("name"),
    });

    const user = await prisma.user.findUnique({
      where: { username: auth.user.username },
    });

    if (!user) {
      // we should never reach this return statement
      // but it's just in case
      return toActionState("ERROR", t("ErrorNotAuthorized"), formData);
    }

    await prisma.user.update({
      where: {
        id: auth.user.id,
      },
      data: {
        username: name,
      },
    });
  } catch (error) {
    return fromErrorToAction(error, formData);
  }

  return toActionState("SUCCESS", t("SuccessProfileChange"));
};
