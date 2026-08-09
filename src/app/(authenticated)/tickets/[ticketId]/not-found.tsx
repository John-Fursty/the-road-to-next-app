import Link from "next/link";
import { Placeholder } from "@/components/placeholder";
import { Button } from "@/components/ui/button";
import { ticketsPath } from "@/paths";
import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations("Pages.Ticket.NotFound");

  return (
    <Placeholder
      label={t("Label")}
      button={
        <Button asChild variant="outline" className="bg-background">
          <Link href={ticketsPath()}>{t("buttonLabel")}</Link>
        </Button>
      }
    />
  );
}
