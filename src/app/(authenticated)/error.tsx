"use client";

import { Placeholder } from "@/components/placeholder";
import { useTranslations } from "next-intl";

export default function Error({ error }: { error: Error }) {
  const t = useTranslations("Error");

  return <Placeholder label={t("Label")} />; // or display error.message
}
