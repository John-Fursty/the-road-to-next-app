import { useTranslations } from "next-intl";
import { Header } from "@/app/_navigation/header";

export default function HeaderWrapper() {
  const t = useTranslations("AccountDropdown");
  const t2 = useTranslations("TicketBounty");

  return (
    <Header
      accountDropdownLabels={{
        label: t("Label"),
        profileLabel: t("Profile"),
        passwordLabel: t("Password"),
        signOutLabel: t("SignOut"),
        signUpLabel: t("SignUp"),
        signInLabel: t("SignIn"),
        logoLabel: t2("Logo"),
      }}
    />
  );
}
