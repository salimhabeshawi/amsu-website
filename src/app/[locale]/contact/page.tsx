import { getTranslations } from "next-intl/server";
import { ExternalButton } from "@/components/ui/ExternalButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { site } from "@/config/site";
import { initLocale, pageMeta, type Params } from "@/lib/page";

export async function generateMetadata({ params }: Params) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return pageMeta(t("metaTitle"), t("metaDescription"), "/contact");
}

export default async function Contact({ params }: Params) {
  await initLocale(params);
  const [t, c] = await Promise.all([getTranslations("common"), getTranslations("contact")]);
  const pending = t("linkSoon");
  const faq = c.raw("faq") as readonly { q: string; a: string }[];

  return (
    <>
      <PageHeader title={c("title")} lead={c("lead")} />
      <div className="wrap section">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2>{c("directHeading")}</h2>
            <dl className="mt-6 space-y-6 border-t-2 border-brand pt-6">
              <div>
                <dt className="text-muted">{t("phone")}</dt>
                <dd className="mt-1 text-xl font-bold">
                  {site.phone ? (
                    <a className="text-link" dir="ltr" href={`tel:${site.phone}`}>
                      {site.phone}
                    </a>
                  ) : (
                    t("toBeAnnounced")
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-muted">{t("ourMasjid")}</dt>
                <dd className="mt-1 space-y-3">
                  <div className="text-xl font-bold">
                    <a
                      className="text-link"
                      href={site.links.masjidMap}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t("viewOnMaps")}
                    </a>
                  </div>
                  <div className="rounded-2xl border border-gold-500/40 bg-linear-to-br from-canvas/85 via-surface/75 to-line/50 p-2 shadow-[0_12px_32px_-10px_rgb(0_0_0_/_0.22),inset_0_1px_0_rgb(255_255_255_/_0.35)] ring-1 ring-white/25 ring-inset backdrop-blur-md">
                    <div className="overflow-hidden rounded-xl border border-ink/10 bg-surface">
                      <iframe
                        title={c("mapTitle")}
                        src={site.links.masjidEmbed}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="block h-52 w-full border-0"
                      />
                    </div>
                  </div>
                </dd>
              </div>
              <div>
                <dt className="text-muted">{t("email")}</dt>
                <dd className="mt-1 text-xl font-bold break-words">
                  {site.email ? (
                    <a className="text-link" href={`mailto:${site.email}`}>
                      {site.email}
                    </a>
                  ) : (
                    t("toBeAnnounced")
                  )}
                </dd>
              </div>
            </dl>
          </div>
          <div className="h-fit bg-surface p-7 md:p-10">
            <h2 className="text-3xl">{c("onlineHeading")}</h2>
            <p className="mt-3 text-muted">{c("onlineText")}</p>
            <div className="mt-7 flex flex-col items-start gap-3">
              <ExternalButton
                primary
                href={site.links.telegram}
                label={t("telegram")}
                pending={pending}
              />
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-3xl">
          <h2 className="mb-6">{c("faqHeading")}</h2>
          <div className="border-t-2 border-brand">
            {faq.map(({ q, a }) => (
              <details key={q} className="group border-b border-line">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-bold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden="true" className="text-2xl text-brand group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-5 text-muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
