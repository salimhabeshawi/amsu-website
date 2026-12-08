import Image from "next/image";
import { getTranslations } from "next-intl/server";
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
  const [t, programs, events, news] = await Promise.all([
    getTranslations("common"),
    getPrograms(),
    getUpcomingEvents(3),
    getNews(3),
  ]);

  return (
    <>
      <section className="overflow-hidden border-b border-gold-500/50">
        <div className="wrap grid items-center gap-10 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-20">
          <div>
            <h1>{site.name}</h1>
            <p className="mt-6 max-w-xl text-xl text-muted md:text-2xl">
              A home for Muslim students at AASTU, where we learn the deen, help each other study
              and serve those around us.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/join" className="btn btn-primary">
                {t("join")}
              </Link>
              <Link href="/programs" className="btn btn-secondary">
                {t("programs")}
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[19rem] sm:max-w-md md:max-w-none">
            <div aria-hidden="true" className="khatam settle absolute inset-0 bg-gold-500" />
            <div aria-hidden="true" className="khatam settle absolute inset-[2px] bg-white" />
            <div className="khatam settle absolute inset-[4%]">
              <Image
                src="/images/hero.jpg"
                alt="Placeholder for a photo of students on campus"
                fill
                priority
                sizes="(min-width: 768px) 450px, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <h2>Students looking after students</h2>
          <div className="max-w-2xl text-xl">
            <p>
              {site.shortName} is the Muslim students&apos; jama&apos;ah at {site.university}. It is
              run by students, for the years when many of us are far from home and carrying a heavy
              course load.
            </p>
            <p className="mt-6">
              <Link href="/about" className="text-link">
                Read about the union
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="wrap">
          <h2>What we do</h2>
          <ul className="mt-10 grid border-t-2 border-green-700 md:grid-cols-2 md:gap-x-16">
            {programs.map((p) => (
              <li key={p.id} className="flex gap-4 border-b border-green-100 py-6">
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
              <h2>Coming up</h2>
              <Link href="/events" className="text-link">
                {t("allEvents")}
              </Link>
            </div>
            <EventList
              events={events}
              empty="No upcoming events yet. Check back soon, or see past events."
            />
          </div>
          <div>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
              <h2>Announcements</h2>
              <Link href="/news" className="text-link">
                {t("allNews")}
              </Link>
            </div>
            <NewsList articles={news} />
          </div>
        </div>
      </section>

      <section aria-label="Life in the jama'ah" className="bg-green-900 py-3">
        <div className="grid grid-cols-2 gap-3 px-3 md:grid-cols-4">
          {[
            ["gallery-1", "a Qur'an circle", "col-span-2"],
            ["gallery-2", "books and notes", ""],
            ["gallery-3", "community service", ""],
          ].map(([file, subject, span]) => (
            <div key={file} className={`relative h-48 md:h-96 ${span}`}>
              <Image
                src={`/images/${file}.jpg`}
                alt={`Placeholder for a photo of ${subject}`}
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
          <h2>How to join</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              ["Reach out", "Use the join link, or find us at our meeting place."],
              [
                "Meet your contact",
                "A senior student helps you find your way and answers questions.",
              ],
              ["Pick where to take part", "Join a circle, a tutorial group or a volunteer sector."],
            ].map(([title, text], i) => (
              <li key={title} className="border-t-2 border-green-700 pt-5">
                <span
                  aria-hidden="true"
                  className="khatam grid size-12 place-items-center bg-green-700 font-display text-xl font-bold text-white"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4">{title}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </li>
            ))}
          </ol>
          <Link href="/join" className="btn btn-primary mt-10">
            {t("join")}
          </Link>
        </div>
      </section>
    </>
  );
}
