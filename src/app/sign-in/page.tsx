import Link from "next/link";
import { useTranslations } from "next-intl";
import { CardCompact } from "@/components/card-compact";
import { SignInForm } from "@/features/auth/components/sign-in-form";
import { passwordForgotPath, signUpPath } from "@/paths";

const SignInPage = () => {
  const t = useTranslations("Pages.SignIn");
  const t2 = useTranslations("Components");

  return (
    <>
      <div className="flex flex-col justify-center items-center flex-1">
        <CardCompact
          title={t("Title")}
          description={t("Description")}
          className="w-full max-w-105 fade-in-from-top"
          content={
            <SignInForm
              emailPlaceholder={t2("Email")}
              passwordPlaceholder={t2("Password")}
              signInLabel={t2("SignIn")}
            />
          }
          footer={
            <>
              <Link
                className="text-sm text-muted-foreground"
                href={signUpPath()}
              >
                {t("FirstLink")}
              </Link>

              <Link
                className="text-sm text-muted-foreground"
                href={passwordForgotPath()}
              >
                {t("SecondLink")}
              </Link>
            </>
          }
        />
      </div>
    </>
  );
};

export default SignInPage;
