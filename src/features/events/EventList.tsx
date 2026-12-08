import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Sample } from "@/components/ui/Sample";
import { formatDate } from "@/lib/format";
import type { Event } from "./schema";

export function EventList({
  events,
  empty,
  level: Heading = "h3",
}: {
  events: Event[];
  empty: string;
  level?: "h2" | "h3";
}) {
  const locale = useLocale();
  if (events.length === 0) {
    return (
      <p className="rounded-sm border border-dashed border-green-500 p-6 text-muted">{empty}</p>
    );
  }
  return (
    <ul className="border-t-2 border-green-700">
      {events.map((e) => (
        <li
          key={e.id}
          className="group relative grid grid-cols-[4.5rem_minmax(0,1fr)] gap-5 border-b border-green-100 py-6 sm:grid-cols-[6rem_minmax(0,1fr)]"
        >
          <time dateTime={e.startsAt} className="font-display leading-none text-green-700">
            <span className="block text-5xl font-bold">
              {formatDate(e.startsAt, locale, { day: "numeric" })}
            </span>
            <span className="mt-1 block text-lg">
              {formatDate(e.startsAt, locale, { month: "short", year: "numeric" })}
            </span>
          </time>
          <div>
            <Heading className="text-[1.4rem] leading-tight">
              <Link
                href={`/events/${e.slug}`}
                className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
              >
                {e.title}
              </Link>
            </Heading>
            <p className="mt-1 max-w-xl text-muted">{e.summary}</p>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 text-base">
              <span>
                {formatDate(e.startsAt, locale, {
                  weekday: "long",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </span>
              <span>{e.location}</span>
              <Sample show={e.isPlaceholder} />
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
