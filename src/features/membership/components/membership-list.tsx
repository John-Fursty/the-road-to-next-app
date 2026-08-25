import { format } from "date-fns";
import { LucideBan, LucideCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getMemberships } from "../queries/get-memberships";
import { MembershipDeleteButton } from "./membership-delete-button";
import { MembershipMoreMenu } from "./membership-more-menu";
import { PermissionToggle } from "./permission-toggle";

type MembershipsListProps = {
  organizationId: string;
};

const MembershipsList = async ({ organizationId }: MembershipsListProps) => {
  const t = await getTranslations("Components.Memberships");
  const t2 = await getTranslations("ConfirmDialog");

  const memberships = await getMemberships(organizationId);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("Username")}</TableHead>
          <TableHead>{t("Email")}</TableHead>
          <TableHead>{t("JoinedAt")}</TableHead>
          <TableHead>{t("VerifiedEmail")}</TableHead>
          <TableHead>{t("Role")}</TableHead>
          <TableHead>{t("CanDeleteTicket")}</TableHead>
          <TableHead />
        </TableRow>
      </TableHeader>
      <TableBody>
        {memberships.map((membership) => {
          const membershipMoreMenu =
            membership.membershipRole == "HEADADMIN" ? null : (
              <MembershipMoreMenu
                userId={membership.userId}
                organizationId={membership.organizationId}
                membershipRole={membership.membershipRole}
                toastUpdating={t("ToastUpdating")}
                roles={t("Roles")}
                admin={t("Admin")}
                member={t("Member")}
              />
            );

          const deleteButton = (
            <MembershipDeleteButton
              organizationId={membership.organizationId}
              userId={membership.userId}
              title={t2("Title")}
              description={t2("Description")}
              toastDeleting={t2("SubmitButton")}
              cancelButton={t2("CancelButton")}
              submitButton={t2("ToastDeleting")}
              titleForce={t2("TitleForce")}
              descriptionForce={t2("DescriptionForce")}
              toastDeletingForce={t2("SubmitButtonForce")}
              submitButtonForce={t2("ToastDeletingForce")}
            />
          );

          const buttons = (
            <>
              {membershipMoreMenu}
              {deleteButton}
            </>
          );

          return (
            <TableRow key={membership.userId}>
              <TableCell>{membership.user.username}</TableCell>
              <TableCell>{membership.user.email}</TableCell>
              <TableCell>
                {format(membership.joinedAt, "yyyy-MM-dd, HH:mm")}
              </TableCell>
              <TableCell>
                {membership.user.emailVerified ? (
                  <LucideCheck />
                ) : (
                  <LucideBan />
                )}
              </TableCell>
              <TableCell>
                {membership.membershipRole == "ADMIN"
                  ? t("Admin")
                  : membership.membershipRole == "HEADADMIN"
                    ? t("HeadAdmin")
                    : t("Member")}
              </TableCell>
              <TableCell>
                <PermissionToggle
                  userId={membership.userId}
                  organizationId={membership.organizationId}
                  permissionKey="canDeleteTicket"
                  permissionValue={membership.canDeleteTicket}
                />
              </TableCell>
              <TableCell className="flex justify-end gap-x-1">
                {buttons}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

export { MembershipsList };
