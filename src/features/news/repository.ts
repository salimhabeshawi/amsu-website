import { articles } from "@/content/news";
import { articleSchema } from "./schema";

const all = () =>
  articleSchema
    .array()
    .parse(articles)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export async function getNews(limit?: number) {
  return all().slice(0, limit);
}
export async function getNewsBySlug(slug: string) {
  return all().find((a) => a.slug === slug) ?? null;
}
