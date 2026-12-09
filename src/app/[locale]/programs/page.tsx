import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/ui/PageHeader";
import { Sample } from "@/components/ui/Sample";
import { Star } from "@/components/ui/Star";
import { getPrograms } from "@/features/programs/repository";
import { Link } from "@/i18n/navigation";
import { initLocale, pageMeta, type Params } from "@/lib/page";

export async function generateMetadata({ params }: Params) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "programs" });
  return pageMeta(t("metaTitle"), t("metaDescription"), "/programs");
}

export default async function Programs({ params }: Params) {
  await initLocale(params);
  const [t, programs] = await Promise.all([getTranslations("programs"), getPrograms()]);
  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} />
      <div className="wrap section">
        {programs.map((p) => (
          <section
            key={p.id}
            id={p.slug}
            className="grid scroll-mt-24 gap-4 border-t-2 border-brand py-10 md:grid-cols-[1fr_1.4fr] md:gap-16"
          >
            <div>
              <h2 className="flex items-start gap-3 text-3xl">
                <Star className="mt-1.5 size-5" />
                {p.title}
              </h2>
              <p className="mt-3 flex items-center gap-3 text-gold-text">
                {p.rhythm}
                <Sample show={p.isPlaceholder} />
              </p>
            </div>
            <div>
              <p className="text-xl">{p.summary}</p>
              <p className="mt-3 text-muted">{p.detail}</p>
            </div>
          </section>
        ))}
        <p className="border-t-2 border-brand pt-10 text-xl">
          {t("ctaPrompt")}{" "}
          <Link href="/contact" className="text-link">
            {t("ctaLink")}
          </Link>
        </p>
      </div>
    </>
  );
}
