"use client";

import { LucideKanban } from "lucide-react";
import Link from "next/link";
import { LocaleSwitcher } from "@/components/language/language-switcher";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { homePath, signInPath, signUpPath, ticketsPath } from "@/paths";
import { ThemeSwitcher } from "../../components/theme/theme-switcher";
import { Button } from "../../components/ui/button";
import { AccountDropdown } from "./account-dropdown";

type HeaderProps = {
  accountDropdownLabels?: {
    label: string;
    profileLabel: string;
    passwordLabel: string;
    signOutLabel: string;
    signUpLabel: string;
    signInLabel: string;
    logoLabel: string;
  };
};

const Header = ({ accountDropdownLabels }: HeaderProps) => {
  const { user, isFetched } = useAuth();

  if (!isFetched) return null;

  const navItems = user ? (
    <>
      <AccountDropdown
        user={user}
        label={accountDropdownLabels?.label || "Аккаунт"}
        profileLabel={accountDropdownLabels?.profileLabel || "Профиль"}
        passwordLabel={accountDropdownLabels?.passwordLabel || "Пароль"}
        signOutLabel={accountDropdownLabels?.signOutLabel || "Выйти"}
      />
    </>
  ) : (
    <>
      <Button asChild variant="outline" className="rounded-sm">
        <Link href={signUpPath()}>
          {accountDropdownLabels?.signUpLabel || "Зарегистрироваться"}
        </Link>
      </Button>

      <Button asChild variant="default" className="rounded-sm">
        <Link href={signInPath()}>
          {accountDropdownLabels?.signInLabel || "Войти"}
        </Link>
      </Button>
    </>
  );

  return (
    <nav className="header-from-top supports-backdrop-blur:bg-background/60 fixed left-0 right-0 top-0 z-20 border-b bg-background/95 backdrop-blur w-full flex py-2.5 px-5 justify-between">
      <div className="flex align-items gap-x-2">
        <Button asChild variant="ghost">
          <Link href={homePath()}>
            <LucideKanban />
            <h1 className="ml-2 text-lg font-semibold">
              {accountDropdownLabels?.logoLabel ||
                "Сайт учителя информатики Рыбачёнок Наталии Викторовны"}
            </h1>
          </Link>
        </Button>
      </div>
      <div className="flex align-items gap-x-2">
        <LocaleSwitcher />
        <ThemeSwitcher />
        {navItems}
      </div>
    </nav>
  );
};

export { Header };
