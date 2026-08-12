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
import { inngest } from "@/lib/inngest";
import { prisma } from "@/lib/prisma";
import { invitationPath } from "@/paths";
import { generateInvitationLink } from "../utils/generate-invitation";

const createInvitationSchema = z.object({
  email: z.email({ message: "Invalid email address" }),
});

export const createInvitation = async (
  organizationId: string,
  _actionState: ActionState,
  formData: FormData,
) => {
  const t = await getTranslations("ActionState");

  const { user } = await getAdminOrRedirect(organizationId);

  try {
    const { email } = createInvitationSchema.parse({
      email: formData.get("email"),
    });

    const targetMembership = await prisma.membership.findFirst({
      where: {
        organizationId,
        user: {
          email,
        },
      },
    });

    if (targetMembership) {
      return toActionState("ERROR", t("ErrorCreateInvitation"));
    }

    // TODO: invite by email link to join organization

    const emailInvitationLink = await generateInvitationLink(
      user.id,
      organizationId,
      email,
    );

    await inngest.send({
      name: "app/invitation.created",
      data: {
        userId: user.id,
        organizationId,
        email,
        emailInvitationLink,
      },
    });

    console.log(emailInvitationLink);
  } catch (error) {
    return fromErrorToAction(error);
  }

  revalidatePath(invitationPath(organizationId));

  return toActionState("SUCCESS", t("SuccessCreateInvitation"));
};
