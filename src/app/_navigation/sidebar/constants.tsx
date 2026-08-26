"use client";

import {
  LucideBook,
  LucideBookCopy,
  LucideBookOpen,
  LucideCircleUser,
  LucideLibrary,
  LucideUsers,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  accountProfilePath,
  homePath,
  organizationsPath,
  ticketsByOrganizationPath,
  ticketsPath,
  usefulTicketsPath,
} from "@/paths";
import { NavItem } from "./types";

export const useNavItems = (isAdmin: boolean): NavItem[] => {
  const t = useTranslations("Sidebar");

  if (isAdmin) {
    return [
      {
        title: t("Admin.FirstSection"),
        icon: <LucideLibrary />,
        href: homePath(),
      },
      {
        title: t("Admin.SecondSection"),
        icon: <LucideBookCopy />,
        href: ticketsByOrganizationPath(),
      },
      {
        title: t("Admin.SecondAddedSection"),
        icon: <LucideBookOpen />,
        href: usefulTicketsPath(),
      },
      {
        separator: true,
        title: t("Admin.ThirdSection"),
        icon: <LucideCircleUser />,
        href: accountProfilePath(),
      },
      {
        title: t("Admin.FourthSection"),
        icon: <LucideUsers />,
        href: organizationsPath(),
      },
    ];
  } else {
    return [
      {
        title: t("Member.FirstSection"),
        icon: <LucideBookCopy />,
        href: ticketsByOrganizationPath(),
      },
      {
        title: t("Member.SecondAddedSection"),
        icon: <LucideBookOpen />,
        href: usefulTicketsPath(),
      },
      {
        separator: true,
        title: t("Member.SecondSection"),
        icon: <LucideUsers />,
        href: organizationsPath(),
      },
    ];
  }
};

export const closedClassName =
  "text-background opacity-0 transition-all duration-300 group-hover:z-40 group-hover:ml-4 group-hover:rounded group-hover:bg-foreground group-hover:p-2 group-hover:opacity-100";
