import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Sample } from "@/components/ui/Sample";
import { getEventBySlug, getEvents } from "@/features/events/repository";
import { Link } from "@/i18n/navigation";
import { formatDate } from "@/lib/format";
import { initLocale, pageMeta, type Params } from "@/lib/page";

type Props = Params<{ slug: string }>;

export async function generateStaticParams() {
  return (await getEvents("en")).map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const e = await getEventBySlug(slug, locale);
  return e ? pageMeta(e.title, e.summary, `/events/${e.slug}`) : {};
}

export default async function EventPage({ params }: Props) {
  const locale = await initLocale(params);
  const [c, t, e] = await Promise.all([
    getTranslations("common"),
    getTranslations("events"),
    getEventBySlug((await params).slug),
  ]);
  if (!e) notFound();
  return (
    <article className="wrap section max-w-4xl">
      <Link href="/events" className="text-link">
        {c("allEvents")}
      </Link>
      <h1 className="mt-6">{e.title}</h1>
      <dl className="mt-8 grid gap-4 border-y border-gold-500 py-5 sm:grid-cols-2">
        <div>
          <dt className="text-muted">{t("when")}</dt>
          <dd className="font-bold">
            <time dateTime={e.startsAt}>
              {formatDate(e.startsAt, locale, { dateStyle: "full", timeStyle: "short" })}
            </time>
          </dd>
        </div>
        <div>
          <dt className="text-muted">{t("where")}</dt>
          <dd className="font-bold">{e.location}</dd>
        </div>
      </dl>
      <p className="mt-3">
        <Sample show={e.isPlaceholder} />
      </p>
      {e.image && (
        <Image
          src={e.image}
          alt={e.imageAlt ?? ""}
          width={1200}
          height={750}
          priority
          sizes="(min-width: 896px) 832px, 100vw"
          className="mt-6 rounded-sm"
        />
      )}
      <div className="mt-10 max-w-2xl space-y-5 text-xl">
        <p>{e.summary}</p>
        {e.body.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </article>
  );
}
