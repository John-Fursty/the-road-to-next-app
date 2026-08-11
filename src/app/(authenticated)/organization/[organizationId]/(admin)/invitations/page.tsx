import { Heading } from "@/components/heading";
import { Spinner } from "@/features/ticket/components/spinner";
import { Suspense } from "react";
import { OrganizationBreadcrumbs } from "../_navigation/tabs";
import { InvitationList } from "@/features/invitation/components/invitation-list";
import { InvitationCreateButton } from "@/features/invitation/components/invitation-create-button";
import { getTranslations } from "next-intl/server";

type InvitationsPageProps = {
  params: Promise<{
    organizationId: string;
  }>;
};

const InvitationsPage = async ({ params }: InvitationsPageProps) => {
  const { organizationId } = await params;

  const t = await getTranslations("Credentials");
  const t2 = await getTranslations("Pages.Organization.Invitations");
  const t3 = await getTranslations("Components.Invitation");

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
          <InvitationCreateButton
            organizationId={organizationId}
            buttonCreate={t3("ButtonCreate")}
            description={t3("Description")}
            email={t3("Email")}
            cancelButton={t3("Cancel")}
            submitButton={t3("ButtonSubmit")}
          />
        }
      ></Heading>

      <Suspense fallback={<Spinner />}>
        <InvitationList organizationId={organizationId} />
      </Suspense>
    </div>
  );
};

export default InvitationsPage;
