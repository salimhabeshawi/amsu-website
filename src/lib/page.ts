import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { site } from "@/config/site";

export type Params<T = object> = { params: Promise<{ locale: string } & T> };

/** Enables static rendering with next-intl. Call at the top of every page. */
export async function initLocale(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  setRequestLocale(locale);
  return locale;
}

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      images: ["/images/share.png"],
    },
  };
}
