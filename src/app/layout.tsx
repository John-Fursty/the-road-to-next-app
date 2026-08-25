import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import {
  EB_Garamond,
  Geist,
  Geist_Mono,
  Inter,
  Playfair_Display,
} from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { SideBar } from "@/app/_navigation/sidebar/components/sidebar";
import { getLocale } from "@/components/language/get-locale";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import HeaderWrapper from "@/features/layout/components/header-wrapper";
import { cn } from "@/lib/utils";
import { ReactQueryProvider } from "./_providers/react-query/react-query-provider";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const geistHeading = Geist({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-display",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin", "cyrillic"],
  variable: "--font-serif",
  display: "swap",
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
      className={cn(
        "h-full antialiased",
        inter.variable,
        geistSans.variable,
        geistMono.variable,
        geistHeading.variable,
        playfairDisplay.variable,
        ebGaramond.variable,
      )}
    >
      <body className="font-sans">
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
        <Analytics />
      </body>
    </html>
  );
}
