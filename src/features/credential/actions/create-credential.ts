"use server";

import { revalidatePath } from "next/cache";
import { getTranslations } from "next-intl/server";
import z from "zod";
import {
  ActionState,
  fromErrorToAction,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect";
import { credentialsPath } from "@/paths";
import { generateCredentialLink } from "../utils/generate-credential";

export const createCredential = async (
  organizationId: string,
  _actionState: ActionState,
  formData: FormData,
) => {
  const t = await getTranslations("ActionState");
  const t2 = await getTranslations("Attachments");

  const createCredentialSchema = z.object({
    name: z
      .string()
      .min(1, { message: t2("IsRequired") })
      .max(191),
  });

  await getAdminOrRedirect(organizationId);

  let secret;

  try {
    const { name } = createCredentialSchema.parse({
      name: formData.get("name"),
    });

    secret = await generateCredentialLink(organizationId, name);

    // await inngest.send({
    //   name: "app/Credential.created",
    //   data: {
    //     userId: user.id,
    //     organizationId,
    //     name,
    //     nameCredentialLink,
    //   },
    // });
  } catch (error) {
    return fromErrorToAction(error);
  }

  revalidatePath(credentialsPath(organizationId));

  return toActionState("SUCCESS", `${t("SuccessCredential")} ${secret}`);
};
