import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { prisma } from "@/lib/prisma";

export const getResourceSection = async (id: string) => {
  await getAuthOrRedirect();

  return await prisma.resourceSection.findUnique({
    where: { id },
    include: {
      resources: {
        orderBy: {
          order: "asc",
        },
      },
    },
  });
};
