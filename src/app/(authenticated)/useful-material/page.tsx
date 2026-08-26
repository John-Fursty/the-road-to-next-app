import { Heading } from "@/components/heading";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { ResourcesSection } from "@/features/resource-section/components/resource-section";
import { getResourceSections } from "@/features/resource-section/queries/get-resource-sections";
import { getTranslations } from "next-intl/server";

const usefulMaterialPage = async () => {
  const t = await getTranslations("Pages.Resource");
  const sections = await getResourceSections();
  const { user } = await getAuthOrRedirect();

  const isSuperAdmin =
    user.email == "admin@admin.com" || user.email == "r_natalyaa@mail.ru";

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading
        title={t("UFMaterialLabel")}
        description={t("UFMaterialDescription")}
      />

      <ResourcesSection
        initialSections={sections}
        isSuperAdmin={isSuperAdmin}
      />
    </div>
  );
};

export default usefulMaterialPage;
