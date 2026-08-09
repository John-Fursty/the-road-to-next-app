"use client";

import { useTranslations } from "next-intl";

import {
  LucideBook,
  LucideBookCopy,
  LucideCircleUser,
  LucideLibrary,
  LucideUsers,
} from "lucide-react";
import {
  accountProfilePath,
  homePath,
  organizationsPath,
  ticketsByOrganizationPath,
  ticketsPath,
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
        title: t("Admin.ThirdSection"),
        icon: <LucideBook />,
        href: ticketsPath(),
      },
      {
        separator: true,
        title: t("Admin.FourthSection"),
        icon: <LucideCircleUser />,
        href: accountProfilePath(),
      },
      {
        title: t("Admin.FifthSection"),
        icon: <LucideUsers />,
        href: organizationsPath(),
      },
    ];
  } else {
    return [
      {
        title: t("Member.FirstSection"),
        icon: <LucideLibrary />,
        href: homePath(),
      },
      {
        title: t("Member.SecondSection"),
        icon: <LucideBookCopy />,
        href: ticketsByOrganizationPath(),
      },
      {
        separator: true,
        title: t("Member.ThirdSection"),
        icon: <LucideCircleUser />,
        href: accountProfilePath(),
      },
      {
        title: t("Member.FourthSection"),
        icon: <LucideUsers />,
        href: organizationsPath(),
      },
    ];
  }
};

export const closedClassName =
  "text-background opacity-0 transition-all duration-300 group-hover:z-40 group-hover:ml-4 group-hover:rounded group-hover:bg-foreground group-hover:p-2 group-hover:opacity-100";
