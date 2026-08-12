"use server";

import { getTranslations } from "next-intl/server";
import { toActionState } from "@/components/form/utils/to-action-state";
import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect";
import { prisma } from "@/lib/prisma";

type deleteCredentialProps = {
  organizationId: string;
  id: string;
};

export const deleteCredential = async ({
  organizationId,
  id,
}: deleteCredentialProps) => {
  const t = await getTranslations("ActionState");

  await getAdminOrRedirect(organizationId);

  const credential = await prisma.credential.findUnique({
    where: {
      id,
    },
  });

  if (!credential) {
    return toActionState("ERROR", t("ErrorDeleteCredential"));
  }

  await prisma.credential.delete({
    where: {
      id,
    },
  });

  return toActionState("SUCCESS", t("SuccessDeleteCredential"));
};
