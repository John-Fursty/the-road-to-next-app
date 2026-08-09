import { Heading } from "@/components/heading";
import { AccountTabs } from "../_navigation/tabs";
import { useTranslations } from "next-intl";
import { CardCompact } from "@/components/card-compact";
import { ProfileChangeForm } from "@/features/profile/components/profile-change-form";

const ProfilePage = () => {
  const t = useTranslations("Profile");

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading
        title={t("ProfileLabel")}
        description={t("PasswordDescription")}
        tabs={
          <AccountTabs
            profileLabel={t("ProfileLabel")}
            passwordLabel={t("PasswordLabel")}
          />
        }
      />

      <div className="flex flex-col items-center flex-1">
        <CardCompact
          title={t("ProfileChangeTitle")}
          description={t("ProfileChangeDescription")}
          className="w-full max-w-105 fade-in-from-top"
          content={
            <ProfileChangeForm
              placeholder={t("ProfilePlaceholder")}
              label={t("ProfileSendLabel")}
            />
          }
        />
      </div>
    </div>
  );
};

export default ProfilePage;
