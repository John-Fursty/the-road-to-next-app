import { redirect } from "next/navigation";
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
import { ticketsByOrganizationPath } from "@/paths";

export const dynamic = "force-dynamic";

type TicketsPageProps = {
  searchParams: Promise<SearchParams>;
};

const TicketsPage = async ({ searchParams }: TicketsPageProps) => {
  const t = await getTranslations("Pages.Ticket.Create");
  const t2 = await getTranslations("Components.Ticket");

  const { user, activeOrganization } = await getAuthOrRedirect();

  // const isAdmin =
  //   activeOrganization?.membershipByUser.membershipRole === "ADMIN" ||
  //   activeOrganization?.membershipByUser.membershipRole === "HEADADMIN";

  const isSuperAdmin =
    user.email == "admin@admin.com" || user.email == "r_natalyaa@mail.ru";

  if (!isSuperAdmin) {
    redirect(ticketsByOrganizationPath());
  }

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading
        title={t("HeadingTitle")}
        description={t("HeadingDescription")}
      />

      <CardCompact
        title={t("Title")}
        description={t("Description")}
        className="self-center w-full max-w-105"
        content={
          <TicketUpsertForm
            title={t2("Title")}
            content={t2("Content")}
            deadline={t2("Deadline")}
            edit={t2("Edit")}
            create={t2("Create")}
            commentsEnabledLabel={t2("CommentsEnabled")}
            commentsDisabledLabel={t2("CommentsDisabled")}
          />
        }
      />

      <Suspense fallback={<Spinner />}>
        <TicketList
          userId={user?.id}
          searchParams={searchParamsCache.parse(await searchParams)}
        />
      </Suspense>
    </div>
  );
};

export default TicketsPage;
