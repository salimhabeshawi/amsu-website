import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Sample } from "@/components/ui/Sample";
import { formatDate } from "@/lib/format";
import type { Article } from "./schema";

export function NewsList({
  articles,
  level: Heading = "h3",
}: {
  articles: Article[];
  level?: "h2" | "h3";
}) {
  const locale = useLocale();
  const t = useTranslations("news");
  if (articles.length === 0) return <p className="text-muted">{t("empty")}</p>;
  return (
    <ul className="divide-y divide-gold-500/50">
      {articles.map((a) => (
        <li key={a.id} className="group relative py-6 first:pt-0">
          <p className="flex items-center gap-3 text-base text-gold-text">
            <time dateTime={a.publishedAt}>{formatDate(a.publishedAt, locale)}</time>
            <Sample show={a.isPlaceholder} />
          </p>
          <Heading className="mt-1 text-[1.4rem] leading-tight">
            <Link
              href={`/news/${a.slug}`}
              className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
            >
              {a.title}
            </Link>
          </Heading>
          <p className="mt-2 max-w-2xl text-muted">{a.summary}</p>
        </li>
      ))}
    </ul>
  );
}
