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

  let href, src, href2, src2;
  const name = activeOrganization?.name || "";

  switch (name.split(" ")[0]) {
    case "6":
      href = "/pdfs/6-rus.pdf";
      src = "/images/6-rus.jpg";
      href2 = "/pdfs/6-bel.pdf";
      src2 = "/images/6-bel.jpg";
      break;
    case "7":
      href = "/pdfs/7-rus.pdf";
      src = "/images/7-rus.jpg";
      href2 = "/pdfs/7-bel.pdf";
      src2 = "/images/7-bel.jpg";
      break;
    case "8":
      href = "/pdfs/8-rus.pdf";
      src = "/images/8-rus.jpg";
      href2 = "/pdfs/8-bel.pdf";
      src2 = "/images/8-bel.jpg";
      break;
    case "9":
      href = "/pdfs/9-rus.pdf";
      src = "/images/9-rus.jpg";
      href2 = "/pdfs/9-bel.pdf";
      src2 = "/images/9-bel.jpg";
      break;
    case "10":
      href = "/pdfs/10-rus.pdf";
      src = "/images/10-rus.jpg";
      href2 = "/pdfs/10-bel.pdf";
      src2 = "/images/10-bel.jpg";
      break;
    case "11":
      href = "/pdfs/11-rus.pdf";
      src = "/images/11-rus.jpg";
      href2 = "/pdfs/11-bel.pdf";
      src2 = "/images/11-bel.jpg";
      break;
    default:
      href = "";
      src = "";
      href2 = "";
      src2 = "";
  }

  console.log(activeOrganization?.name, href);

  const t = await getTranslations("Sidebar");
  const t2 = await getTranslations("Pages.Ticket.Organization");
  const t3 = await getTranslations("Components.Ticket");

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading
        title={t("Admin.SecondSection")}
        description={t2("HeadingDescription")}
      />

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

      {href ? (
        <div className="fixed top-1/4 left-20% flex-1 flex items-center justify-center px-4">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex justify-center transition hover:opacity-80"
          >
            <BookCover
              src={src}
              alt="Обложка учебника 1"
              className="max-w-80 h-auto object-cover rounded-md shadow-md"
            />
          </a>
        </div>
      ) : null}

      {href ? (
        <div className="fixed top-1/4 right-0 flex-1 flex items-center justify-center px-4">
          <a
            href={href2}
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center w-full transition hover:opacity-80"
          >
            <BookCover
              src={src2}
              alt="Обложка учебника 2"
              className="max-w-80 h-auto object-cover rounded-md shadow-md"
            />
          </a>
        </div>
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
