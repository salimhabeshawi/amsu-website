import { articles } from "@/content/news";
import { localizeByKey } from "@/lib/localize";
import { articleSchema } from "./schema";

const all = async (locale?: string) =>
  (await localizeByKey(articleSchema.array().parse(articles), "news", (a) => a.slug, locale)).sort(
    (a, b) => b.publishedAt.localeCompare(a.publishedAt),
  );

export async function getNews(limit?: number, locale?: string) {
  return (await all(locale)).slice(0, limit);
}
export async function getNewsBySlug(slug: string, locale?: string) {
  return (await all(locale)).find((a) => a.slug === slug) ?? null;
}
