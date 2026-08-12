import { useTranslations } from "next-intl";
import { CardCompact } from "@/components/card-compact";
import { OrganizationCreateForm } from "@/features/organization/components/organization-create-form";

const OnboardingPage = () => {
  const t = useTranslations("OnBoarding");
  const t2 = useTranslations("Components");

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

export default OnboardingPage;
