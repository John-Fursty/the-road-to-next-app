"use server";

import { revalidatePath } from "next/cache";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { prisma } from "@/lib/prisma";
import { usefulTicketsPath } from "@/paths";
import { getTranslations } from "next-intl/server";

export const createSection = async (title: string) => {
  const t = await getTranslations("ActionState");
  const { activeOrganization } = await getAuthOrRedirect();

  const isAdmin =
    activeOrganization?.membershipByUser.membershipRole == "ADMIN" ||
    activeOrganization?.membershipByUser.membershipRole == "HEADADMIN";

  if (!isAdmin) {
    throw new Error(t("ErrorNotAuthorized"));
  }

  if (!title || title.trim() === "") {
    throw new Error(t("ErrorNoTitle"));
  }

  const lastSection = await prisma.resourceSection.findFirst({
    orderBy: {
      order: "desc",
    },
    select: {
      order: true,
    },
  });

  const section = await prisma.resourceSection.create({
    data: {
      title: title.trim(),
      order: (lastSection?.order ?? -1) + 1,
    },
    include: {
      resources: true,
    },
  });

  revalidatePath(usefulTicketsPath());
  return section;
};
