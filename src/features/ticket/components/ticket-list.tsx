import { Placeholder } from "@/components/placeholder";
import { getTickets } from "@/features/ticket/queries/get-tickets";
import { ParseSearchParams } from "../search-params";
import { TicketItem } from "./ticket-item";
import { TicketPagination } from "./ticket-pagination";
import { TicketSearchInput } from "./ticket-search-input";
import { TicketSortSelect } from "./ticket-sort-select";
import { getTranslations } from "next-intl/server";

type TicketListProps = {
  userId?: string;
  byOrganization?: boolean;
  searchParams: ParseSearchParams;
};

const TicketList = async ({
  userId,
  byOrganization = false,
  searchParams,
}: TicketListProps) => {
  const t = await getTranslations("Components.Ticket");

  const { list: tickets, metadata: ticketMetadata } = await getTickets(
    userId,
    byOrganization,
    searchParams,
  );

  return (
    <div className="flex-1 flex flex-col items-center gap-y-4 fade-in-from-top">
      <div className="w-full max-w-105 grid grid-cols-2 gap-x-2">
        <TicketSearchInput placeholder={t("SearchTickets")} />
        <TicketSortSelect
          options={[
            {
              sortKey: "createdAt",
              sortValue: "desc",
              label: t("FirstSortLabel"),
            },
            {
              sortKey: "createdAt",
              sortValue: "asc",
              label: t("SecondSortLabel"),
            },
            {
              sortKey: "bounty",
              sortValue: "desc",
              label: t("ThirdSortLabel"),
            },
            {
              sortKey: "title",
              sortValue: "desc",
              label: t("FourthSortLabel"),
            },
          ]}
        />
      </div>

      {tickets.length ? (
        tickets.map((ticket) => <TicketItem key={ticket.id} ticket={ticket} />)
      ) : (
        <Placeholder label={t("NoTicketFound")} />
      )}

      <div className="w-full max-w-105">
        <TicketPagination paginationTicketMetadata={ticketMetadata} />
      </div>
    </div>
  );
};

export { TicketList };
