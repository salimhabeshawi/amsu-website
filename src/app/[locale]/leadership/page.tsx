import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/ui/PageHeader";
import { Sample } from "@/components/ui/Sample";
import { getLeadersByYear } from "@/features/leadership/repository";
import type { Leader } from "@/features/leadership/schema";
import { initLocale, pageMeta, type Params } from "@/lib/page";

export async function generateMetadata({ params }: Params) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "leadership" });
  return pageMeta(t("metaTitle"), t("metaDescription"), "/leadership");
}

function Person({ leader, portraitAlt }: { leader: Leader; portraitAlt: string }) {
  return (
    <li>
      <div className="relative aspect-square bg-line">
        {leader.photo ? (
          <Image
            src={leader.photo}
            alt={portraitAlt}
            fill
            sizes="(min-width: 768px) 260px, 45vw"
            className="object-cover"
          />
        ) : (
          <div className="grid size-full place-items-center">
            <Image src="/images/emblem.png" alt="" width={96} height={96} className="opacity-40" />
          </div>
        )}
      </div>
      <h3 className="mt-3 text-xl">{leader.role}</h3>
      <p className="text-muted">{leader.name}</p>
      <Sample show={leader.isPlaceholder} />
    </li>
  );
}

export default async function Leadership({ params }: Params) {
  await initLocale(params);
  const [t, nav, years] = await Promise.all([
    getTranslations("leadership"),
    getTranslations("nav"),
    getLeadersByYear(),
  ]);
  const id = (year: string) => `year-${year.replace("/", "-")}`;
  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} />
      <div className="wrap section">
        <nav aria-label={nav("yearsNav")} className="flex flex-wrap gap-3">
          {years.map(({ year }) => (
            <a key={year} href={`#${id(year)}`} className="btn btn-secondary">
              {year}
            </a>
          ))}
        </nav>
        {years.map(({ year, members }) => (
          <section
            key={year}
            id={id(year)}
            className="mt-14 scroll-mt-24 border-t-2 border-brand pt-8"
          >
            <h2>{year}</h2>
            {(
              [
                ["executive", t("executive")],
                ["sector", t("sector")],
              ] as const
            ).map(([group, label]) => (
              <div key={group}>
                <p className="mt-8 mb-4 text-xl font-bold">{label}</p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
                  {members
                    .filter((m) => m.group === group)
                    .map((m) => (
                      <Person
                        key={m.id}
                        leader={m}
                        portraitAlt={t("portraitAlt", { name: m.name })}
                      />
                    ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
