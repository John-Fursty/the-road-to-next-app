import { LucidePlus } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { Heading } from "@/components/heading";
import { Button } from "@/components/ui/button";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { OrganizationList } from "@/features/organization/components/organization-list";
import { Spinner } from "@/features/ticket/components/spinner";
import { organizationCreatePath } from "@/paths";

const OrganizationPage = async () => {
  const t = await getTranslations("Pages.Organization");

  const auth = await getAuthOrRedirect();

  const isAdmin =
    auth.activeOrganization?.membershipByUser.membershipRole === "ADMIN" ||
    auth.activeOrganization?.membershipByUser.membershipRole === "HEADADMIN";

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading
        title={t("Title")}
        description={t("Description")}
        actions={
          isAdmin ? (
            <Button asChild className="pb-1.5">
              <Link href={organizationCreatePath()} className="pt-1">
                <LucidePlus className="w-4 h-4" />
                {t("LinkLabel")}
              </Link>
            </Button>
          ) : null
        }
      ></Heading>

      <Suspense fallback={<Spinner />}>
        <OrganizationList />
      </Suspense>
    </div>
  );
};

export default OrganizationPage;
