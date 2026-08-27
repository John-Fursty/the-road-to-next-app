"use server";

import { revalidatePath } from "next/cache";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { prisma } from "@/lib/prisma";
import { usefulTicketsPath } from "@/paths";
import { getTranslations } from "next-intl/server";
import { uploadLogo } from "@/lib/blob";

export const createResource = async (formData: FormData) => {
  const sectionId = formData.get("sectionId") as string;
  const name = formData.get("name") as string;
  const url = formData.get("url") as string;
  const logoFile = formData.get("logoFile") as File | null;

  let logoUrl: string | null = null;

  const t = await getTranslations("ActionState");
  const { activeOrganization } = await getAuthOrRedirect();

  const isAdmin =
    activeOrganization?.membershipByUser.membershipRole == "ADMIN" ||
    activeOrganization?.membershipByUser.membershipRole == "HEADADMIN";

  if (!isAdmin) {
    throw new Error(t("ErrorNotAuthorized"));
  }

  if (logoFile && logoFile.size > 0) {
    const maxSize = 5 * 1024 * 1024; // 5 МБ
    if (logoFile.size > maxSize) {
      throw new Error("Файл слишком большой (максимум 5 МБ)");
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/svg+xml",
    ];
    if (!allowedTypes.includes(logoFile.type)) {
      throw new Error("Неподдерживаемый тип файла");
    }

    // Загружаем в Vercel Blob
    logoUrl = await uploadLogo(logoFile, name);
  }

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
      logo: logoUrl, // теперь это полный URL из Blob
      section: { connect: { id: sectionId } },
      order: (lastResource?.order ?? -1) + 1,
    },
  });

  revalidatePath(usefulTicketsPath());
  return resource;
};
