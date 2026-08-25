import { getTranslations } from "next-intl/server";
import { SearchParams } from "nuqs/server";
import { Suspense } from "react";
import { CardCompact } from "@/components/card-compact";
import { Heading } from "@/components/heading";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { Spinner } from "@/features/ticket/components/spinner";
import { TicketList } from "@/features/ticket/components/ticket-list";
import { TicketUpsertForm } from "@/features/ticket/components/ticket-upsert-form";
import { searchParamsCache } from "@/features/ticket/search-params";

export const dynamic = "force-dynamic";

type TicketByOrganizationPageProps = {
  searchParams: Promise<SearchParams>;
};

const TicketByOrganizationPage = async ({
  searchParams,
}: TicketByOrganizationPageProps) => {
  const auth = await getAuthOrRedirect();
  const isAdmin =
    auth.activeOrganization?.membershipByUser.membershipRole === "ADMIN" ||
    auth.activeOrganization?.membershipByUser.membershipRole === "HEADADMIN";

  const t = await getTranslations("Sidebar");
  const t2 = await getTranslations("Pages.Ticket.Organization");
  const t3 = await getTranslations("Components.Ticket");

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading
        title={t("Admin.SecondSection")}
        description={t2("HeadingDescription")}
      />

      {isAdmin ? (
        <CardCompact
          title={t2("CardTitle")}
          description={t2("CardDescription")}
          className="self-center w-full max-w-105"
          content={
            <TicketUpsertForm
              title={t3("Title")}
              content={t3("Content")}
              deadline={t3("Deadline")}
              edit={t3("Edit")}
              create={t3("Create")}
            />
          }
        />
      ) : null}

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
