import "./globals.css";
import type { Metadata } from "next";
import {
  EB_Garamond,
  Figtree,
  Geist,
  Geist_Mono,
  Noto_Sans,
  Playfair_Display,
  Public_Sans,
} from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Header } from "@/app/_navigation/header";
import { SideBar } from "@/app/_navigation/sidebar/components/sidebar";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { ReactQueryProvider } from "./_providers/react-query/react-query-provider";
import HeaderWrapper from "@/features/layout/components/header-wrapper";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "@/components/language/get-locale";
import { getMessages } from "next-intl/server";

const geistHeading = Geist({ subsets: ["latin"], variable: "--font-heading" });

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Natalia Viktorovna Rybachonak",
  description:
    "The website of Informatics teacher Natalia Viktorovna Rybachonak",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      // className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, ebGaramond.variable, "font-sans", geist.variable, geistHeading.variable)}
    >
      <body className="">
        <NextIntlClientProvider locale={locale}>
          <ThemeProvider>
            <ReactQueryProvider>
              <NuqsAdapter>
                <HeaderWrapper />
                <div className="flex h-screen overflow-hidden border-collapse">
                  <SideBar />

                  <main className="min-h-screen flex-1 overflow-y-auto overflow-x-hidden py-24 px-8 bg-secondary/20 flex flex-col">
                    {children}
                  </main>
                </div>
                <Toaster expand />
              </NuqsAdapter>
            </ReactQueryProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
