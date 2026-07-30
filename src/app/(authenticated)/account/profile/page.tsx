import { Heading } from "@/components/heading";
import { AccountTabs } from "../_navigation/tabs";
import { useTranslations } from "next-intl";

const ProfilePage = () => {
  const t = useTranslations("Profile");

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading
        title="Profile"
        description="All your profile information"
        tabs={
          <AccountTabs
            profileLabel={t("ProfileLabel")}
            passwordLabel={t("PasswordLabel")}
          />
        }
      />
    </div>
  );
};

export default ProfilePage;
