import Link from "next/link";
import { CardCompact } from "@/components/card-compact";
import { SignUpForm } from "@/features/auth/components/sign-up-form";
import { signInPath } from "@/paths";
import { useTranslations } from "next-intl";

const SignUpPage = () => {
  const t = useTranslations("Pages.SignUp");
  const t2 = useTranslations("Components");

  return (
    <>
      <div className="flex flex-col justify-center items-center flex-1">
        <CardCompact
          title={t("Title") || "Sign Up"}
          description={t("Description") || "Create account to get started"}
          className="w-full max-w-105 fade-in-from-top"
          content={
            <SignUpForm
              usernamePlaceholder={t2("Username")}
              emailPlaceholder={t2("Email")}
              passwordPlaceholder={t2("Password")}
              confirmPasswordPlaceholder={t2("ConfirmPassword")}
              signUpLabel={t2("SignUp")}
            />
          }
          footer={
            <Link className="text-sm text-muted-foreground" href={signInPath()}>
              {t("FirstLink")}
            </Link>
          }
        />
      </div>
    </>
  );
};

export default SignUpPage;
