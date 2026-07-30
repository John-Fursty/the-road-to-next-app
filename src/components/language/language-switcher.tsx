"use client";

import { useRouter } from "next/navigation";
import { LucideGlobe } from "lucide-react";
import { setCookieByKey } from "@/actions/cookies";
import { Locale } from "./constants";
import { Button } from "../ui/button";
import { useLocale } from "next-intl";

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
