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

export const useNavItems = (): NavItem[] => {
  const t = useTranslations("Sidebar");

  return [
    {
      title: t("FirstSection"),
      icon: <LucideLibrary />,
      href: homePath(),
    },
    {
      title: t("SecondSection"),
      icon: <LucideBookCopy />,
      href: ticketsByOrganizationPath(),
    },
    {
      title: t("ThirdSection"),
      icon: <LucideBook />,
      href: ticketsPath(),
    },
    {
      separator: true,
      title: t("FourthSection"),
      icon: <LucideCircleUser />,
      href: accountProfilePath(),
    },
    {
      title: t("FifthSection"),
      icon: <LucideUsers />,
      href: organizationsPath(),
    },
  ];
};

export const closedClassName =
  "text-background opacity-0 transition-all duration-300 group-hover:z-40 group-hover:ml-4 group-hover:rounded group-hover:bg-foreground group-hover:p-2 group-hover:opacity-100";
