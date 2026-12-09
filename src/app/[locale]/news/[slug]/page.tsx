import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Sample } from "@/components/ui/Sample";
import { getNews, getNewsBySlug } from "@/features/news/repository";
import { Link } from "@/i18n/navigation";
import { formatDate } from "@/lib/format";
import { initLocale, pageMeta, type Params } from "@/lib/page";

type Props = Params<{ slug: string }>;

export async function generateStaticParams() {
  return (await getNews(undefined, "en")).map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const a = await getNewsBySlug(slug, locale);
  return a ? pageMeta(a.title, a.summary, `/news/${a.slug}`) : {};
}

export default async function ArticlePage({ params }: Props) {
  const locale = await initLocale(params);
  const [c, a] = await Promise.all([getTranslations("common"), getNewsBySlug((await params).slug)]);
  if (!a) notFound();
  return (
    <article className="wrap section max-w-3xl">
      <Link href="/news" className="text-link">
        {c("allNews")}
      </Link>
      <h1 className="mt-6">{a.title}</h1>
      <p className="mt-5 flex items-center gap-3 border-b border-gold-500 pb-6 text-gold-text">
        <time dateTime={a.publishedAt}>{formatDate(a.publishedAt, locale)}</time>
        <Sample show={a.isPlaceholder} />
      </p>
      <div className="mt-8 space-y-5 text-xl">
        <p>{a.summary}</p>
        {a.body.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </article>
  );
}
