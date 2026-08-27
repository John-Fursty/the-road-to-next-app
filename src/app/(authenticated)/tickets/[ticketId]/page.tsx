import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Separator } from "@/components/ui/separator";
import { Attachments } from "@/features/attachments/components/attachments";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { Comments } from "@/features/comment/components/comments/comments";
import { getComments } from "@/features/comment/queries/get-comments";
import { isCommentToOrganization } from "@/features/ticket/actions/is-comment-to-organization";
import { ReferencedTickets } from "@/features/ticket/components/referenced-ticket";
import { TicketItem } from "@/features/ticket/components/ticket-item";
import { getTicket } from "@/features/ticket/queries/get-ticket";
import { homePath } from "@/paths";

type TicketPageProps = {
  params: Promise<{ ticketId: string }>;
};

const TicketPage = async ({ params }: TicketPageProps) => {
  const t = await getTranslations("Components.Comments");

  const { activeOrganization } = await getAuthOrRedirect();

  const isAdmin =
    activeOrganization?.membershipByUser.membershipRole === "ADMIN" ||
    activeOrganization?.membershipByUser.membershipRole === "HEADADMIN";

  const { ticketId } = await params;

  const canCreateComment = await isCommentToOrganization(ticketId);

  const ticketPromise = getTicket(ticketId);
  const commentsPromise = getComments({ ticketId });

  const [ticket, paginatedComments] = await Promise.all([
    ticketPromise,
    commentsPromise,
  ]);

  if (!ticket) {
    notFound();
  }

  const isComments = ticket.commentsEnabled;

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Breadcrumbs
        breadcrumbs={[
          { title: t("Tickets"), href: homePath() },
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
              isOwner={ticket.isOwner || isAdmin}
              isAdmin={isAdmin}
            />
          }
          referencedTickets={<ReferencedTickets ticketId={ticket.id} />}
          comments={
            isComments ? (
              <Comments
                ticketId={ticket.id}
                paginatedComments={paginatedComments}
                Title={t("Title")}
                Description={t("Description")}
                Placeholder={t("Placeholder")}
                Label={t("Label")}
                NoMoreComment={t("NoMoreComment")}
                canCreateComment={canCreateComment}
                isAdmin={isAdmin}
              />
            ) : null
          }
        />
      </div>
    </div>
  );
};

export default TicketPage;
