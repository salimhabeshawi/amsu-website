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
  variable: "--font-cormorant",
  src: [
    { path: "../../fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500" },
    { path: "../../fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600" },
    { path: "../../fonts/cormorant-garamond-latin-700-normal.woff2", weight: "700" },
  ],
});
const body = localFont({
  variable: "--font-jakarta",
  src: [
    { path: "../../fonts/plus-jakarta-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../../fonts/plus-jakarta-sans-latin-500-normal.woff2", weight: "500" },
    { path: "../../fonts/plus-jakarta-sans-latin-600-normal.woff2", weight: "600" },
    { path: "../../fonts/plus-jakarta-sans-latin-700-normal.woff2", weight: "700" },
  ],
});
const arabic = localFont({
  variable: "--font-amiri",
  src: [
    { path: "../../fonts/amiri-arabic-400-normal.woff2", weight: "400" },
    { path: "../../fonts/amiri-arabic-700-normal.woff2", weight: "700" },
  ],
  preload: false,
});
const arabicSans = localFont({
  variable: "--font-arabic-sans",
  src: [
    { path: "../../fonts/noto-sans-arabic-arabic-400-normal.woff2", weight: "400" },
    { path: "../../fonts/noto-sans-arabic-arabic-500-normal.woff2", weight: "500" },
    { path: "../../fonts/noto-sans-arabic-arabic-700-normal.woff2", weight: "700" },
  ],
  preload: false,
});
const ethiopicDisplay = localFont({
  variable: "--font-ethiopic-serif",
  src: [
    { path: "../../fonts/noto-serif-ethiopic-ethiopic-600-normal.woff2", weight: "600" },
    { path: "../../fonts/noto-serif-ethiopic-ethiopic-700-normal.woff2", weight: "700" },
  ],
  preload: false,
});
const ethiopicBody = localFont({
  variable: "--font-ethiopic-sans",
  src: [
    { path: "../../fonts/noto-sans-ethiopic-ethiopic-400-normal.woff2", weight: "400" },
    { path: "../../fonts/noto-sans-ethiopic-ethiopic-500-normal.woff2", weight: "500" },
    { path: "../../fonts/noto-sans-ethiopic-ethiopic-700-normal.woff2", weight: "700" },
  ],
  preload: false,
});

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: activeLocale, namespace: "meta" });
  return {
    metadataBase: new URL(site.url),
    title: { default: `${t("siteName")} (${t("shortName")})`, template: `%s | ${t("shortName")}` },
    description: t("description"),
    openGraph: { images: ["/images/share.png"], siteName: t("siteName") },
  };
}
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#123c1e" },
    { media: "(prefers-color-scheme: dark)", color: "#09140d" },
  ],
};

const SCHEME_SCRIPT = `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){document.querySelector('meta[name="color-scheme"]').content=s}}catch{}`;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Layout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("nav");
  const fontVars = [
    display.variable,
    body.variable,
    arabic.variable,
    arabicSans.variable,
    ethiopicDisplay.variable,
    ethiopicBody.variable,
  ].join(" ");
  return (
    <html
      lang={locale}
      dir={["ar"].includes(locale) ? "rtl" : "ltr"}
      data-scroll-behavior="smooth"
      className={fontVars}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: SCHEME_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <NextIntlClientProvider>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:bg-canvas focus:p-3 focus:text-ink"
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
