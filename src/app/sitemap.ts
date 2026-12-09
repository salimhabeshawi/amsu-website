import type { MetadataRoute } from "next";
import { navItems, site } from "@/config/site";
import { getEvents } from "@/features/events/repository";
import { getNews } from "@/features/news/repository";
import { routing } from "@/i18n/routing";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [events, news] = await Promise.all([
    getEvents(routing.defaultLocale),
    getNews(undefined, routing.defaultLocale),
  ]);
  const paths = [
    "",
    "/contact",
    ...navItems.map((n) => n.href),
    ...events.map((e) => `/events/${e.slug}`),
    ...news.map((a) => `/news/${a.slug}`),
  ];
  return routing.locales.flatMap((locale) => {
    const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
    return paths.map((path) => ({ url: `${site.url}${prefix}${path}` }));
  });
}
