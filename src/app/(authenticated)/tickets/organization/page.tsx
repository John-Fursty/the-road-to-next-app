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
import { BookCover } from "@/components/book-cover";

export const dynamic = "force-dynamic";

type TicketByOrganizationPageProps = {
  searchParams: Promise<SearchParams>;
};

const TicketByOrganizationPage = async ({
  searchParams,
}: TicketByOrganizationPageProps) => {
  const { user, activeOrganization } = await getAuthOrRedirect();

  const isSuperAdmin =
    user.email == "admin@admin.com" || user.email == "r_natalyaa@mail.ru";

  const t = await getTranslations("Sidebar");
  const t2 = await getTranslations("Pages.Ticket.Organization");
  const t3 = await getTranslations("Components.Ticket");

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading
        title={t("Admin.SecondSection")}
        description={t2("HeadingDescription")}
      />

      {/* <div className="flex items-stretch gap-4 w-full"> */}
      {isSuperAdmin ? (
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
              commentsEnabledLabel={t3("CommentsEnabled")}
              commentsDisabledLabel={t3("CommentsDisabled")}
            />
          }
        />
      ) : null}

      <div className="fixed top-1/4 left-20% flex-1 flex items-center justify-center px-4">
        <a
          href="/pdfs/6-rus.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex justify-center transition hover:opacity-80"
        >
          <BookCover
            src="/images/6-rus.jpg"
            alt="Обложка учебника 1"
            className="max-w-80 h-auto object-cover rounded-md shadow-md"
          />
        </a>
      </div>

      <div className="fixed top-1/4 right-0 flex-1 flex items-center justify-center px-4">
        <a
          href="/pdfs/6-bel.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="flex justify-center w-full transition hover:opacity-80"
        >
          <BookCover
            src="/images/6-bel.jpg"
            alt="Обложка учебника 2"
            className="max-w-80 h-auto object-cover rounded-md shadow-md"
          />
        </a>
      </div>
      {/* </div> */}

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
