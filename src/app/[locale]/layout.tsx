import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { site } from "@/config/site";
import { routing } from "@/i18n/routing";
import "../globals.css";

const display = localFont({
  variable: "--font-alegreya",
  src: [
    { path: "../../fonts/alegreya-latin-500-normal.woff2", weight: "500" },
    { path: "../../fonts/alegreya-latin-700-normal.woff2", weight: "700" },
  ],
});
const body = localFont({
  variable: "--font-alegreya-sans",
  src: [
    { path: "../../fonts/alegreya-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../../fonts/alegreya-sans-latin-500-normal.woff2", weight: "500" },
    { path: "../../fonts/alegreya-sans-latin-700-normal.woff2", weight: "700" },
  ],
});
const arabic = localFont({
  variable: "--font-amiri",
  src: "../../fonts/amiri-arabic-400-normal.woff2",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} (${site.shortName})`, template: `%s | ${site.shortName}` },
  description: site.description,
  openGraph: { images: ["/images/share.png"], siteName: site.name },
};
export const viewport: Viewport = { themeColor: "#123c1e" };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Layout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("nav");
  return (
    <html
      lang={locale}
      dir={["ar"].includes(locale) ? "rtl" : "ltr"}
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} ${arabic.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <NextIntlClientProvider>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:p-3"
          >
            {t("skip")}
          </a>
          <Header />
          <main id="content" tabIndex={-1} className="flex-1">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
