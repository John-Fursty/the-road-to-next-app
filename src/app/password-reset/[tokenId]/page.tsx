import { CardCompact } from "@/components/card-compact";
import { PasswordResetForm } from "@/features/password/components/password-reset-form";
import { getTranslations } from "next-intl/server";

type PasswordResetPageProps = {
  params: Promise<{
    tokenId: string;
  }>;
};
const PasswordResetPage = async ({ params }: PasswordResetPageProps) => {
  const { tokenId } = await params;
  const t = await getTranslations("AccountDropdown");
  const t2 = await getTranslations("Pages.PasswordResetPage");

  return (
    <>
      <div className="flex flex-col justify-center items-center flex-1">
        <CardCompact
          title={t2("Title")}
          description={t2("Description")}
          className="w-full max-w-105 fade-in-from-top"
          content={
            <PasswordResetForm
              tokenId={tokenId}
              passwordPlaceholder={t("Password")}
              confirmPasswordPlaceholder={t("ConfirmPassword")}
              label={t("ResetPasswordLabel")}
            />
          }
        />
      </div>
    </>
  );
};

export default PasswordResetPage;
