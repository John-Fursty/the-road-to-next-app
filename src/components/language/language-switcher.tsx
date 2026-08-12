"use client";

import { LucideGlobe } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { setCookieByKey } from "@/actions/cookies";
import { Button } from "../ui/button";
import { Locale } from "./constants";

const LocaleSwitcher = () => {
  const router = useRouter();

  const currentLocale = useLocale();

  const switchLocale = async (newLocale: Locale) => {
    await setCookieByKey("locale", newLocale);
    router.refresh();
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => switchLocale(currentLocale === "by" ? "ru" : "by")}
    >
      <LucideGlobe />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
};

export { LocaleSwitcher };
