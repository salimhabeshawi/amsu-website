import type { MetadataRoute } from "next";
import { navItems, site } from "@/config/site";
import { getEvents } from "@/features/events/repository";
import { getNews } from "@/features/news/repository";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [events, news] = await Promise.all([getEvents(), getNews()]);
  return [
    "",
    "/join",
    ...navItems.map((n) => n.href),
    ...events.map((e) => `/events/${e.slug}`),
    ...news.map((a) => `/news/${a.slug}`),
  ].map((path) => ({ url: `${site.url}${path}` }));
}
