import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { Heading } from "@/components/heading";
import { InvitationCreateButton } from "@/features/invitation/components/invitation-create-button";
import { MembershipsList } from "@/features/membership/components/membership-list";
import { Spinner } from "@/features/ticket/components/spinner";
import { OrganizationBreadcrumbs } from "../_navigation/tabs";
import { LoginCreateButton } from "@/features/auth/components/login-create-button";

type MembershipsPageProps = {
  params: Promise<{
    organizationId: string;
  }>;
};

const MembershipsPage = async ({ params }: MembershipsPageProps) => {
  const { organizationId } = await params;

  const t = await getTranslations("Credentials");
  const t2 = await getTranslations("Pages.Organization.Memberships");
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
          <>
            <InvitationCreateButton
              organizationId={organizationId}
              buttonCreate={t3("ButtonCreate")}
              description={t3("Description")}
              email={t3("Email")}
              cancelButton={t3("Cancel")}
              submitButton={t3("ButtonSubmit")}
            />
            <LoginCreateButton
              organizationId={organizationId}
              buttonCreate={t3("Auth.ButtonCreate")}
              description={t3("Auth.Description")}
              emailPlaceholder={t3("Auth.Email")}
              submitButton={t3("Auth.ButtonSubmit")}
              usernamePlaceholder={t3("Auth.UsernamePlaceholder")}
              passwordPlaceholder={t3("Auth.PasswordPlaceholder")}
              confirmPasswordPlaceholder={t3("Auth.ConfirmPasswordPlaceholder")}
            />
          </>
        }
      ></Heading>

      <Suspense fallback={<Spinner />}>
        <MembershipsList organizationId={organizationId} />
      </Suspense>
    </div>
  );
};

export default MembershipsPage;
