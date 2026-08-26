import { toActionState } from "@/components/form/utils/to-action-state";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { prisma } from "@/lib/prisma";
import { getTranslations } from "next-intl/server";

export const getResourceSections = async () => {
  await getAuthOrRedirect();

  return await prisma.resourceSection.findMany({
    include: {
      resources: {
        orderBy: {
          order: "asc",
        },
      },
    },
    orderBy: {
      order: "asc",
    },
  });
};
