import { Download, ExternalLink } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/ui/PageHeader";
import { Sample } from "@/components/ui/Sample";
import { getResources } from "@/features/resources/repository";
import { initLocale, pageMeta, type Params } from "@/lib/page";

export async function generateMetadata({ params }: Params) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "resources" });
  return pageMeta(t("metaTitle"), t("metaDescription"), "/resources");
}

export default async function Resources({ params }: Params) {
  await initLocale(params);
  const [t, resources] = await Promise.all([getTranslations("resources"), getResources()]);
  const categories = [...new Set(resources.map((r) => r.category))];
  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} />
      <div className="wrap section max-w-4xl">
        {categories.map((category) => (
          <section key={category} className="mb-14 last:mb-0">
            <h2 className="mb-5 border-b-2 border-brand pb-3 text-3xl">{category}</h2>
            <ul className="divide-y divide-line">
              {resources
                .filter((r) => r.category === category)
                .map((r) => {
                  const file = r.kind === "PDF";
                  const Icon = file ? Download : ExternalLink;
                  return (
                    <li
                      key={r.id}
                      className="group relative flex items-start justify-between gap-5 py-5"
                    >
                      <div>
                        <h3>
                          <a
                            className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                            href={r.url}
                            {...(file
                              ? { download: true }
                              : { target: "_blank", rel: "noopener noreferrer" })}
                          >
                            {r.title}
                          </a>
                        </h3>
                        <p className="text-muted">{r.description}</p>
                        <p className="mt-1 flex items-center gap-3 text-base text-gold-text">
                          {file ? t("pdfDownload") : t("externalLink")}
                          <Sample show={r.isPlaceholder} />
                        </p>
                      </div>
                      <Icon aria-hidden="true" className="mt-1 size-6 shrink-0 text-brand" />
                    </li>
                  );
                })}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
