import { SearchParams } from "nuqs/server";
import { Suspense } from "react";
import { CardCompact } from "@/components/card-compact";
import { Heading } from "@/components/heading";
import { getAuth } from "@/features/auth/queries/get-auth";
import { Spinner } from "@/features/ticket/components/spinner";
import { TicketList } from "@/features/ticket/components/ticket-list";
import { TicketUpsertForm } from "@/features/ticket/components/ticket-upsert-form";
import { searchParamsCache } from "@/features/ticket/search-params";
import { getTranslations } from "next-intl/server";

export const dynamic = "force-dynamic";

type TicketByOrganizationPageProps = {
  searchParams: Promise<SearchParams>;
};

const TicketByOrganizationPage = async ({
  searchParams,
}: TicketByOrganizationPageProps) => {
  await getAuth();

  const t = await getTranslations("Sidebar");
  const t2 = await getTranslations("Pages.Ticket.Organization");

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading
        title={t("secondSection")}
        description={t2("HeadingDescription")}
      />

      <CardCompact
        title={t2("CardTitle")}
        description={t2("CardDescription")}
        className="self-center w-full max-w-105"
        content={<TicketUpsertForm />}
      />

      <Suspense fallback={<Spinner />}>
        <TicketList
          byOrganization
          searchParams={searchParamsCache.parse(await searchParams)}
        />
      </Suspense>
    </div>
  );
};

export default TicketByOrganizationPage;
