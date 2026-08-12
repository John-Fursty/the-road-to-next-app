import { useTranslations } from "next-intl";
import { CardCompact } from "@/components/card-compact";
import { Heading } from "@/components/heading";
import { PasswordChangeForm } from "@/features/password/components/password-change-form";
import { AccountTabs } from "../_navigation/tabs";

const ProfilePage = () => {
  const t = useTranslations("Profile");

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading
        title={t("PasswordTitle")}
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
          title={t("PasswordChangeTitle")}
          description={t("PasswordChangeDescription")}
          className="w-full max-w-105 fade-in-from-top"
          content={
            <PasswordChangeForm
              placeholder={t("PasswordLabel")}
              label={t("PasswordSendLabel")}
            />
          }
        />
      </div>
    </div>
  );
};

export default ProfilePage;
