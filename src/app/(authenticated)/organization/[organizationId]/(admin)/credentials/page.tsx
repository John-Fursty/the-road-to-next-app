import { Heading } from "@/components/heading";
import { OrganizationBreadcrumbs } from "../_navigation/tabs";
import { CredentialCreateButton } from "@/features/credential/components/credential-create-button";
import { CredentialList } from "@/features/credential/components/credential-list";
import { Spinner } from "@/features/ticket/components/spinner";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

type CredentiaslPageProps = {
  params: Promise<{
    organizationId: string;
  }>;
};

const CredentiaslPage = async ({ params }: CredentiaslPageProps) => {
  const { organizationId } = await params;

  const t = await getTranslations("Credentials");
  const t2 = await getTranslations("Pages.Organization.Credentials");
  const t3 = await getTranslations("Components.Credential");

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading
        title={t2("Title")}
        description={t2("Description")}
        tabs={
          <OrganizationBreadcrumbs
            firstTitle={t("FirstTitle")}
            secondTitle={t("SecondTitle")}
            thirdTitle={t("ThirdTitle")}
            organizationTitle={t("Organization")}
          />
        }
        actions={
          <CredentialCreateButton
            organizationId={organizationId}
            buttonCreate={t3("ButtonCreate")}
            description={t3("Description")}
            nameLabel={t3("NameLabel")}
            cancelButton={t3("CancelLabel")}
            createButton={t3("CreateButton")}
          />
        }
      ></Heading>

      <Suspense fallback={<Spinner />}>
        <CredentialList organizationId={organizationId} />
      </Suspense>
    </div>
  );
};

export default CredentiaslPage;
