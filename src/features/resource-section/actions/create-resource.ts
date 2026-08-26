"use server";

import { revalidatePath } from "next/cache";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { prisma } from "@/lib/prisma";
import { usefulTicketsPath } from "@/paths";
import { getTranslations } from "next-intl/server";

interface CreateResourceInput {
  sectionId: string;
  name: string;
  url: string;
  logo?: string;
}

export const createResource = async (input: CreateResourceInput) => {
  const t = await getTranslations("ActionState");
  const { activeOrganization } = await getAuthOrRedirect();

  const isAdmin =
    activeOrganization?.membershipByUser.membershipRole == "ADMIN" ||
    activeOrganization?.membershipByUser.membershipRole == "HEADADMIN";

  if (!isAdmin) {
    throw new Error(t("ErrorNotAuthorized"));
  }

  const { sectionId, name, url, logo } = input;

  if (!sectionId || !name || !url) {
    throw new Error(t("ErrorNotResourceId"));
  }

  const lastResource = await prisma.resourceLink.findFirst({
    where: { sectionId },
    orderBy: {
      order: "desc",
    },
    select: {
      order: true,
    },
  });

  const resource = await prisma.resourceLink.create({
    data: {
      name: name.trim(),
      url: url.trim(),
      logo: logo?.trim() || "🔗",
      sectionId,
      order: (lastResource?.order ?? -1) + 1,
    },
  });

  revalidatePath(usefulTicketsPath());
  return resource;
};
