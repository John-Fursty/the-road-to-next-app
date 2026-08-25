import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { CardCompact } from "@/components/card-compact";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { OrganizationCreateForm } from "@/features/organization/components/organization-create-form";
import { signInPath } from "@/paths";

const OrganizationCreatePage = async () => {
  const t = await getTranslations("Pages.Organization.Create");
  const t2 = await getTranslations("Components");
  const auth = await getAuthOrRedirect();
  if (auth.activeOrganization?.membershipByUser.membershipRole !== "ADMIN") {
    if (
      auth.activeOrganization?.membershipByUser.membershipRole !== "HEADADMIN"
    ) {
      redirect(signInPath());
    }
  }

  return (
    <div className="flex-1 flex flex-col justify-center items-center">
      <CardCompact
        title={t("Title")}
        description={t("Description")}
        className="w-full max-w-105 fade-in-from-top"
        content={
          <OrganizationCreateForm
            label={t2("Create")}
            placeholder={t2("Organization.Name")}
          />
        }
      />
    </div>
  );
};

export default OrganizationCreatePage;
