import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { Star } from "@/components/ui/Star";
import { site } from "@/config/site";
import { initLocale, pageMeta, type Params } from "@/lib/page";

export const metadata = pageMeta(
  "About",
  "The story, mission, values and structure of AMSU.",
  "/about",
);

// SAMPLE TEXT: replace with the union's own story, mission, vision and values.
const values = [
  ["Sincerity", "We do the work for the sake of Allah, not for position."],
  ["Brotherhood and sisterhood", "No one should go through university alone."],
  ["Excellence in study", "Doing well in class is part of our responsibility."],
  ["Service", "What we learn should benefit people around us."],
];
const structure = [
  ["General members", "Every Muslim student who takes part."],
  [
    "Executive committee",
    "President, vice president, secretary and finance officer, who coordinate the union.",
  ],
  [
    "Sectors",
    "Teams for da'wah and education, academic support, charity and sisters' affairs, each with a head.",
  ],
];

export default async function About({ params }: Params) {
  await initLocale(params);
  const { arabic, translation, source } = site.featuredText;
  return (
    <>
      <PageHeader
        title="About the union"
        lead={`Who ${site.shortName} is, what we aim for and how we are organised.`}
      />
      <section className="section">
        <div className="wrap grid items-start gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2>Our story</h2>
            <p className="mt-5">
              Sample text. {site.name} began with students who wanted to pray together, study
              together and make the first year easier for those who came after them.
            </p>
            <p className="mt-4">
              Today the work is organised into programs and sectors, handed from one academic year
              to the next.
            </p>
            <h2 className="mt-12">Mission</h2>
            <p className="mt-4">
              Sample text. To help Muslim students grow in knowledge and character while succeeding
              in their studies.
            </p>
            <h2 className="mt-12">Vision</h2>
            <p className="mt-4">
              Sample text. Graduates who are firm in their faith, capable in their professions and
              useful to their communities.
            </p>
          </div>
          <Image
            src="/images/about.jpg"
            alt="Placeholder for a photo of a study circle"
            width={1200}
            height={900}
            sizes="(min-width: 768px) 520px, 100vw"
            className="rounded-sm"
          />
        </div>
      </section>
      <section className="section bg-green-900 text-green-100">
        <div className="wrap">
          <h2 className="text-white">What we hold to</h2>
          <dl className="mt-10 grid gap-x-16 md:grid-cols-2">
            {values.map(([name, text]) => (
              <div key={name} className="border-t border-gold-500 py-6">
                <dt className="flex items-center gap-3 font-display text-2xl font-bold text-white">
                  <Star />
                  {name}
                </dt>
                <dd className="mt-2">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section">
        <div className="wrap max-w-4xl">
          <h2>How we are organised</h2>
          <ul className="mt-8 border-s-2 border-green-700">
            {structure.map(([name, text]) => (
              <li key={name} className="relative ps-8 pb-8 last:pb-0">
                <Star className="absolute -start-[11px] top-1.5 size-5" />
                <h3>{name}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </li>
            ))}
          </ul>
          <figure className="mt-16 border-y border-gold-500 py-10 text-center">
            {arabic || translation ? (
              <>
                {arabic && (
                  <p lang="ar" dir="rtl" className="font-arabic text-3xl leading-loose">
                    {arabic}
                  </p>
                )}
                <blockquote className="mt-4 text-xl">{translation}</blockquote>
                <figcaption className="mt-3 text-muted">{source}</figcaption>
              </>
            ) : (
              <p className="text-muted">
                Space for a verse or hadith chosen by the union, with its source.
              </p>
            )}
          </figure>
        </div>
      </section>
    </>
  );
}
