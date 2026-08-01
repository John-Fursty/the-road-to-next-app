import { CardCompact } from "@/components/card-compact";
import { InvitationAcceptForm } from "@/features/invitation/components/invitation-accept-form";
import { getTranslations } from "next-intl/server";

type EmailInvitationPageProps = {
  params: Promise<{
    tokenId: string;
  }>;
};

const EmailInvitationPage = async ({ params }: EmailInvitationPageProps) => {
  const { tokenId } = await params;

  const t = await getTranslations("Pages.EmailInvitation");
  const t2 = await getTranslations("Components");

  return (
    <>
      <div className="flex flex-col justify-center items-center flex-1">
        <CardCompact
          title={t("Title")}
          description={t("Description")}
          className="w-full max-w-105 fade-in-from-top"
          content={
            <InvitationAcceptForm tokenId={tokenId} label={t2("Accept")} />
          }
        />
      </div>
    </>
  );
};

export default EmailInvitationPage;
