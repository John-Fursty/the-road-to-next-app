import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CardCompact } from "@/components/card-compact";
import { Separator } from "@/components/ui/separator";
import { TicketUpsertForm } from "@/features/ticket/components/ticket-upsert-form";
import { getTicket } from "@/features/ticket/queries/get-ticket";
import { homePath, ticketPath } from "@/paths";
import { getTranslations } from "next-intl/server";

type TicketEditPageProps = {
  params: {
    ticketId: string;
  };
};

const ticketEditPage = async ({ params }: TicketEditPageProps) => {
  const resolvedParams = await params;
  const ticket = await getTicket(resolvedParams.ticketId);

  const t = await getTranslations("Pages.Ticket.Edit");
  const t2 = await getTranslations("Components.Ticket");

  const isTicketFound = !!ticket;

  if (!isTicketFound || !ticket.isOwner) {
    notFound();
  }

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Breadcrumbs
        breadcrumbs={[
          { title: t("BreadCrumbs.FirstBreadCrumb"), href: homePath() },
          { title: ticket.title, href: ticketPath(ticket.id) },
          { title: t("BreadCrumbs.SecondBreadCrumb") },
        ]}
      />

      <Separator />

      <div className="flex flex-col justify-center items-center flex-1">
        <CardCompact
          title={t("Title")}
          description={t("Description")}
          className="w-full max-w-105 fade-in-from-top"
          content={
            <TicketUpsertForm
              ticket={ticket}
              title={t2("Title")}
              content={t2("Content")}
              deadline={t2("Deadline")}
              bounty={t2("Bounty")}
              edit={t2("Edit")}
              create={t2("Create")}
            />
          }
        />
      </div>
    </div>
  );
};

export default ticketEditPage;
