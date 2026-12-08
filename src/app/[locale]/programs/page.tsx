import { PageHeader } from "@/components/ui/PageHeader";
import { Sample } from "@/components/ui/Sample";
import { Star } from "@/components/ui/Star";
import { getPrograms } from "@/features/programs/repository";
import { Link } from "@/i18n/navigation";
import { initLocale, pageMeta, type Params } from "@/lib/page";

export const metadata = pageMeta(
  "Programs",
  "Qur'an circles, study halaqas, tutorials, new student welcome, service and Ramadan activities.",
  "/programs",
);

export default async function Programs({ params }: Params) {
  await initLocale(params);
  const programs = await getPrograms();
  return (
    <>
      <PageHeader
        title="Programs"
        lead="Ways to learn, get help and take part during the academic year."
      />
      <div className="wrap section">
        {programs.map((p) => (
          <section
            key={p.id}
            id={p.slug}
            className="grid scroll-mt-24 gap-4 border-t-2 border-green-700 py-10 md:grid-cols-[1fr_1.4fr] md:gap-16"
          >
            <div>
              <h2 className="flex items-start gap-3 text-3xl">
                <Star className="mt-1.5 size-5" />
                {p.title}
              </h2>
              <p className="mt-3 flex items-center gap-3 text-gold-700">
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
        <p className="border-t-2 border-green-700 pt-10 text-xl">
          Want to take part?{" "}
          <Link href="/join" className="text-link">
            See how to join
          </Link>
        </p>
      </div>
    </>
  );
}
