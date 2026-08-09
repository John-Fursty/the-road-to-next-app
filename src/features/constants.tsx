import { LucideCircleCheck, LucideFileText, LucidePencil } from "lucide-react";
import { useTranslations } from "next-intl";

export const TICKET_ICONS = {
  OPEN: <LucideFileText />,
  IN_PROGRESS: <LucidePencil />,
  DONE: <LucideCircleCheck />,
};

export type TicketStatus = keyof typeof TICKET_ICONS;

export const useTicketStatusLabels = () => {
  const t = useTranslations("Pages.Ticket");

  return (key: TicketStatus): string => {
    const statusMap = {
      OPEN: t("Open"),
      IN_PROGRESS: t("InProgress"),
      DONE: t("Done"),
    };
    return statusMap[key];
  };
};
