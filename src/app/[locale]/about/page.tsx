import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/ui/PageHeader";
import { Star } from "@/components/ui/Star";
import { site } from "@/config/site";
import { initLocale, pageMeta, type Params } from "@/lib/page";

export async function generateMetadata({ params }: Params) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return pageMeta(t("metaTitle"), t("metaDescription"), "/about");
}

export default async function About({ params }: Params) {
  await initLocale(params);
  const t = await getTranslations("about");
  const values = t.raw("values") as readonly { name: string; text: string }[];
  const structure = t.raw("structure") as readonly { name: string; text: string }[];
  const { arabic, translation, source } = site.featuredText;
  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} />
      <section className="section">
        <div className="wrap grid items-start gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2>{t("storyHeading")}</h2>
            <p className="mt-5">{t("story1")}</p>
            <p className="mt-4">{t("story2")}</p>
            <h2 className="mt-12">{t("missionHeading")}</h2>
            <p className="mt-4">{t("missionBody")}</p>
            <h2 className="mt-12">{t("visionHeading")}</h2>
            <p className="mt-4">{t("visionBody")}</p>
          </div>
          <Image
            src="/images/about.jpg"
            alt={t("imageAlt")}
            width={1200}
            height={900}
            sizes="(min-width: 768px) 520px, 100vw"
            className="rounded-sm"
          />
        </div>
      </section>
      <section className="section border-y border-gold-500/30 bg-band text-green-100">
        <div className="wrap">
          <h2 className="text-white">{t("valuesHeading")}</h2>
          <dl className="mt-10 grid gap-x-16 md:grid-cols-2">
            {values.map(({ name, text }) => (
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
          <h2>{t("structureHeading")}</h2>
          <ul className="mt-8 border-s-2 border-brand">
            {structure.map(({ name, text }) => (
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
              <p className="text-muted">{t("featuredPlaceholder")}</p>
            )}
          </figure>
        </div>
      </section>
    </>
  );
}
