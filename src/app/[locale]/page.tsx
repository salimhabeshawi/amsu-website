import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { GeometricPattern } from "@/components/ui/GeometricPattern";
import { Star } from "@/components/ui/Star";
import { site } from "@/config/site";
import { EventList } from "@/features/events/EventList";
import { getUpcomingEvents } from "@/features/events/repository";
import { NewsList } from "@/features/news/NewsList";
import { getNews } from "@/features/news/repository";
import { getPrograms } from "@/features/programs/repository";
import { Link } from "@/i18n/navigation";
import { initLocale, type Params } from "@/lib/page";

export const metadata = { alternates: { canonical: "/" } };
export const revalidate = 3600; // keeps "upcoming" current

export default async function Home({ params }: Params) {
  await initLocale(params);
  const [t, m, h, programs, events, news] = await Promise.all([
    getTranslations("common"),
    getTranslations("meta"),
    getTranslations("home"),
    getPrograms(),
    getUpcomingEvents(3),
    getNews(3),
  ]);
  const galleryAlts = h.raw("galleryAlts") as readonly string[];

  return (
    <>
      <section className="relative overflow-hidden border-b border-gold-500/50 bg-canvas">
        <GeometricPattern />
        <div aria-hidden="true" className="hero-veil pointer-events-none absolute inset-0" />
        <div className="wrap relative grid items-center gap-10 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-20">
          <div>
            <h1>{m("siteName")}</h1>
            <p className="mt-6 max-w-xl text-xl text-muted md:text-2xl">{h("heroSubtitle")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                {t("contact")}
              </Link>
              <Link href="/programs" className="btn btn-secondary">
                {t("programs")}
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[19rem] sm:max-w-md md:max-w-none">
            <div className="hero-spin absolute inset-0">
              <div aria-hidden="true" className="khatam absolute inset-0 bg-gold-500" />
              <div aria-hidden="true" className="khatam absolute inset-[2px] bg-canvas" />
              <div className="khatam absolute inset-[4%]">
                <div className="hero-spin-reverse absolute -inset-[22%]">
                  <Image
                    src="/images/hero.jpg"
                    alt={h("heroImageAlt")}
                    fill
                    priority
                    sizes="(min-width: 768px) 650px, 130vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <h2>{h("aboutHeading")}</h2>
          <div className="max-w-2xl text-xl">
            <p>{h("aboutBody")}</p>
            <p className="mt-6">
              <Link href="/about" className="text-link">
                {h("aboutLink")}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="wrap">
          <h2>{h("whatWeDo")}</h2>
          <ul className="mt-10 grid border-t-2 border-brand md:grid-cols-2 md:gap-x-16">
            {programs.map((p) => (
              <li key={p.id} className="flex gap-4 border-b border-line py-6">
                <Star className="mt-1.5 size-5" />
                <div>
                  <h3>
                    <Link
                      href={`/programs#${p.slug}`}
                      className="decoration-gold-500 decoration-2 underline-offset-4 hover:underline"
                    >
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-muted">{p.summary}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
              <h2>{h("comingUp")}</h2>
              <Link href="/events" className="text-link">
                {t("allEvents")}
              </Link>
            </div>
            <EventList events={events} empty={h("emptyEvents")} />
          </div>
          <div>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
              <h2>{h("announcements")}</h2>
              <Link href="/news" className="text-link">
                {t("allNews")}
              </Link>
            </div>
            <NewsList articles={news} />
          </div>
        </div>
      </section>

      <section aria-label={h("galleryLabel")} className="bg-band py-3">
        <div className="grid grid-cols-2 gap-3 px-3 md:grid-cols-4">
          {[
            ["gallery-1", galleryAlts[0] ?? "", "col-span-2"],
            ["gallery-2", galleryAlts[1] ?? "", ""],
            ["gallery-3", galleryAlts[2] ?? "", ""],
          ].map(([file, alt, span]) => (
            <div key={file} className={`relative h-48 md:h-96 ${span}`}>
              <Image
                src={`/images/${file}.jpg`}
                alt={alt}
                fill
                sizes={span ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>{h("howToJoin")}</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                title: h("step1Title"),
                text: (
                  <>
                    {h("step1Prefix")}{" "}
                    <a
                      href={site.links.masjidMap}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      {t("ourMasjid")}
                    </a>
                    .
                  </>
                ),
              },
              {
                title: h("step2Title"),
                text: h("step2Text"),
              },
              {
                title: h("step3Title"),
                text: h("step3Text"),
              },
            ].map(({ title, text }, i) => (
              <li key={title} className="border-t-2 border-brand pt-5">
                <span
                  aria-hidden="true"
                  className="khatam grid size-12 place-items-center bg-brand-solid font-display text-xl font-bold text-white"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4">{title}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </li>
            ))}
          </ol>
          <Link href="/contact" className="btn btn-primary mt-10">
            {t("contact")}
          </Link>
        </div>
      </section>
    </>
  );
}
