import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { Sample } from "@/components/ui/Sample";
import { getLeadersByYear } from "@/features/leadership/repository";
import type { Leader } from "@/features/leadership/schema";
import { initLocale, pageMeta, type Params } from "@/lib/page";

export const metadata = pageMeta(
  "Leadership",
  "AMSU executive committee and sector heads by academic year.",
  "/leadership",
);

function Person({ leader }: { leader: Leader }) {
  return (
    <li>
      <div className="relative aspect-square bg-green-100">
        {leader.photo ? (
          <Image
            src={leader.photo}
            alt={`Portrait of ${leader.name}`}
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
  const years = await getLeadersByYear();
  const id = (year: string) => `year-${year.replace("/", "-")}`;
  return (
    <>
      <PageHeader
        title="Leadership"
        lead="The students serving the union, grouped by academic year."
      />
      <div className="wrap section">
        <nav aria-label="Academic years" className="flex flex-wrap gap-3">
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
            className="mt-14 scroll-mt-24 border-t-2 border-green-700 pt-8"
          >
            <h2>{year}</h2>
            {(
              [
                ["executive", "Executive committee"],
                ["sector", "Sector heads"],
              ] as const
            ).map(([group, label]) => (
              <div key={group}>
                <p className="mt-8 mb-4 text-xl font-bold">{label}</p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
                  {members
                    .filter((m) => m.group === group)
                    .map((m) => (
                      <Person key={m.id} leader={m} />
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
