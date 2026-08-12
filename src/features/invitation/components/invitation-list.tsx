import { format } from "date-fns";
import { getTranslations } from "next-intl/server";
import { Placeholder } from "@/components/placeholder";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getInvitations } from "../queries/get-invitations";
import { InvitationDeleteButton } from "./invitation-delete-button";

type InvitationListProps = {
  organizationId: string;
};

const InvitationList = async ({ organizationId }: InvitationListProps) => {
  const t = await getTranslations("Components.Invitation");
  const t2 = await getTranslations("ConfirmDialog");

  const invitations = await getInvitations(organizationId);

  if (!invitations.length) {
    return <Placeholder label={t("Placeholder")} />;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("Email")}</TableHead>
          <TableHead>{t("InvitedAt")}</TableHead>
          <TableHead>{t("InvitedBy")}</TableHead>
          <TableHead />
        </TableRow>
      </TableHeader>

      <TableBody>
        {invitations.map((invitation) => {
          const deleteButton = (
            <InvitationDeleteButton
              email={invitation.email}
              organizationId={invitation.organizationId}
              title={t2("Title")}
              description={t2("Description")}
              toastDeleting={t2("SubmitButton")}
              cancelButton={t2("CancelButton")}
              submitButton={t2("ToastDeleting")}
            />
          );

          const buttons = <>{deleteButton}</>;

          return (
            <TableRow key={invitation.email}>
              <TableCell>{invitation.email}</TableCell>
              <TableCell>
                {format(invitation.createdAt, "yyyy-MM-dd, HH:mm")}
              </TableCell>
              <TableCell>
                {invitation.invitedByUser
                  ? `${invitation.invitedByUser.username} (${invitation.invitedByUser.email})`
                  : "Deleted User"}
              </TableCell>
              <TableCell className="flex justify-end gap-x-2">
                {buttons}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

export { InvitationList };
