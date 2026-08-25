import { format } from "date-fns";
import {
  LucideArrowLeftRight,
  LucideArrowUpRightFromSquare,
  LucidePen,
} from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { SubmitButton } from "@/components/form/submit-button";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MembershipDeleteButton } from "@/features/membership/components/membership-delete-button";
import { membershipsPath } from "@/paths";
import { getOrganizationsByUser } from "../queries/get-organizations-by-user";
import { OrganizationDeleteButton } from "./organization-delete-button";
import { OrganizationSwitchButton } from "./organization-switch-button";
import { OrganizationEditButton } from "./organization-edit-button";

type OrganizationListProps = {
  limitedAccess?: boolean;
};

const OrganizationList = async ({ limitedAccess }: OrganizationListProps) => {
  const t = await getTranslations("Components.Organization");
  const t2 = await getTranslations("ConfirmDialog");

  const organizations = await getOrganizationsByUser();

  const hasActive = organizations.some(
    (organization) => organization.membershipByUser.isActive,
  );

  // console.log("FROM OrganizationList", organizations);

  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-60">ID</TableHead>
            <TableHead>{t("Name")}</TableHead>
            <TableHead>{t("JoinedAt")}</TableHead>
            <TableHead>{t("Members")}</TableHead>
            <TableHead>{t("MyRole")}</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>

        <TableBody>
          {organizations.map((organization) => {
            const isActive = organization.membershipByUser.isActive;
            const isAdmin =
              organization.membershipByUser.membershipRole === "ADMIN" ||
              organization.membershipByUser.membershipRole == "HEADADMIN";

            const switchButton = (
              <OrganizationSwitchButton
                organizationId={organization.id}
                trigger={
                  <SubmitButton
                    icon={<LucideArrowLeftRight />}
                    label={
                      !hasActive
                        ? t("ActivateLabel")
                        : isActive
                          ? t("ActivateLabel")
                          : t("SwitchLabel")
                    }
                    variant={
                      !hasActive
                        ? "secondary"
                        : isActive
                          ? "default"
                          : "outline"
                    }
                    className="w-32"
                  />
                }
              />
            );

            const detailButton = (
              <Button variant="outline" size="icon" asChild>
                <Link href={membershipsPath(organization.id)}>
                  <LucideArrowUpRightFromSquare className="w-4 h-4"></LucideArrowUpRightFromSquare>
                </Link>
              </Button>
            );

            const editButton = (
              <OrganizationEditButton
                organizationId={organization.id}
                title={t("EditLabel")}
                description={""}
                toastUpdating={t2("ToastUpdating")}
                cancelButton={t2("CancelButton")}
                submitButton={t2("EditButton")}
                currentName={organization.name}
                inputPlaceholder={t("EditPlaceholder")}
              ></OrganizationEditButton>
            );

            const leaveButton = (
              <MembershipDeleteButton
                organizationId={organization.id}
                userId={organization.membershipByUser.userId}
                title={t2("Title")}
                description={t2("Description")}
                toastDeleting={t2("ToastDeleting")}
                cancelButton={t2("CancelButton")}
                submitButton={t2("SubmitButton")}
                titleForce={t2("TitleForce")}
                descriptionForce={t2("DescriptionForce")}
                toastDeletingForce={t2("ToastDeletingForce")}
                submitButtonForce={t2("SubmitButton")}
              />
            );

            const deleteButton = (
              <OrganizationDeleteButton
                organizationId={organization.id}
                title={t2("Title")}
                userId={organization.membershipByUser.userId}
                description={t2("Description")}
                toastDeleting={t2("ToastDeleting")}
                cancelButton={t2("CancelButton")}
                submitButton={t2("SubmitButton")}
                titleForce={t2("TitleForce")}
                descriptionForce={t2("DescriptionForce")}
                toastDeletingForce={t2("ToastDeletingForce")}
                submitButtonForce={t2("SubmitButton")}
              />
            );

            const placeholer = (
              <Button size="icon" disabled className="disabled:opacity-0" />
            );

            const buttons = (
              <>
                {switchButton}
                {limitedAccess ? null : isAdmin ? detailButton : placeholer}
                {limitedAccess ? null : isAdmin ? editButton : placeholer}
                {limitedAccess ? null : leaveButton}
                {limitedAccess ? null : isAdmin ? deleteButton : placeholer}
              </>
            );

            return (
              <TableRow key={organization.id}>
                <TableCell>{organization.id}</TableCell>
                <TableCell>{organization.name}</TableCell>
                <TableCell>
                  {format(
                    organization.membershipByUser.joinedAt,
                    "yyyy-MM-dd, HH:mm",
                  )}
                </TableCell>
                <TableCell>{organization._count.memberships}</TableCell>
                <TableCell>
                  {organization.membershipByUser.membershipRole}
                </TableCell>
                <TableCell className="flex justify-end gap-x-2">
                  {buttons}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export { OrganizationList };
