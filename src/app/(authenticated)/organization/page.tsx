import { Heading } from "@/components/heading";
import { Button } from "@/components/ui/button";
import { OrganizationList } from "@/features/organization/components/organization-list";
import { Spinner } from "@/features/ticket/components/spinner";
import { organizationCreatePath } from "@/paths";
import { LucidePlus } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Suspense } from "react";

const OrganizationPage = () => {
  const t = useTranslations("Pages.Organization");

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading
        title={t("Title")}
        description={t("Description")}
        actions={
          <Button asChild className="pb-1.5">
            <Link href={organizationCreatePath()} className="pt-1">
              <LucidePlus className="w-4 h-4" />
              {t("LinkLabel")}
            </Link>
          </Button>
        }
      ></Heading>

      <Suspense fallback={<Spinner />}>
        <OrganizationList />
      </Suspense>
    </div>
  );
};

export default OrganizationPage;
