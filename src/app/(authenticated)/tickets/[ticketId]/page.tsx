import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Separator } from "@/components/ui/separator";
import { getComments } from "@/features/comment/queries/get-comments";
import { TicketItem } from "@/features/ticket/components/ticket-item";
import { getTicket } from "@/features/ticket/queries/get-ticket";
import { homePath } from "@/paths";
import { Comments } from "@/features/comment/components/comments/comments";
import { Attachments } from "@/features/attachments/components/attachments";
import { ReferencedTickets } from "@/features/ticket/components/referenced-ticket";
import { getTranslations } from "next-intl/server";

type TicketPageProps = {
  params: Promise<{ ticketId: string }>;
};

const TicketPage = async ({ params }: TicketPageProps) => {
  const t = await getTranslations("AccountDropdown");
  const t2 = await getTranslations("Components.Comments");

  const { ticketId } = await params;

  const ticketPromise = getTicket(ticketId);
  const commentsPromise = getComments(ticketId);

  const [ticket, paginatedComments] = await Promise.all([
    ticketPromise,
    commentsPromise,
  ]);

  if (!ticket) {
    notFound();
  }

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Breadcrumbs
        breadcrumbs={[
          { title: "Tickets", href: homePath() },
          { title: ticket.title },
        ]}
      />

      <Separator />

      <div className="flex flex-col gap-y-5 items-center justify-center fade-in-from-top">
        <TicketItem
          ticket={ticket}
          isDetail
          attachments={
            <Attachments
              entityId={ticket.id}
              entity="TICKET"
              isOwner={ticket.isOwner}
            />
          }
          referencedTickets={<ReferencedTickets ticketId={ticket.id} />}
          comments={
            <Comments
              ticketId={ticket.id}
              paginatedComments={paginatedComments}
              t={t2}
            />
          }
        />
      </div>
    </div>
  );
};

export default TicketPage;
