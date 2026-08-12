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
import { getCredentials } from "../queries/get-credentials";
import { CredentialDeleteButton } from "./credential-delete-button";

type CredentialListProps = {
  organizationId: string;
};

const CredentialList = async ({ organizationId }: CredentialListProps) => {
  const t = await getTranslations("Components.Credential");
  const t2 = await getTranslations("ConfirmDialog");

  const credentials = await getCredentials(organizationId);

  if (!credentials.length) {
    return <Placeholder label={t("Placeholder")} />;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("Name")}</TableHead>
          <TableHead>{t("CreatedAt")}</TableHead>
          <TableHead>{t("LastUsed")}</TableHead>
          <TableHead />
        </TableRow>
      </TableHeader>

      <TableBody>
        {credentials.map((credential) => {
          const deleteButton = (
            <CredentialDeleteButton
              organizationId={organizationId}
              id={credential.id}
              title={t2("Title")}
              description={t2("Description")}
              toastDeleting={t2("SubmitButton")}
              cancelButton={t2("CancelButton")}
              submitButton={t2("ToastDeleting")}
            />
          );

          const buttons = <>{deleteButton}</>;

          return (
            <TableRow key={credential.id}>
              <TableCell>{credential.name}</TableCell>
              <TableCell>
                {format(credential.createdAt, "yyyy-MM-dd, HH:mm")}
              </TableCell>
              <TableCell>
                {credential.lastUsed
                  ? format(credential.lastUsed, "yyyy-MM-dd, HH:mm")
                  : "Never"}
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

export { CredentialList };
