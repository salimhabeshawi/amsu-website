import { events } from "@/content/events";
import { localizeByKey } from "@/lib/localize";
import { eventSchema } from "./schema";

const all = (locale?: string) =>
  localizeByKey(eventSchema.array().parse(events), "events", (e) => e.slug, locale);
const time = (iso: string) => new Date(iso).getTime();

export async function getEvents(locale?: string) {
  return all(locale);
}
export async function getUpcomingEvents(limit?: number, locale?: string) {
  const now = Date.now();
  return (await all(locale))
    .filter((e) => time(e.startsAt) >= now)
    .sort((a, b) => time(a.startsAt) - time(b.startsAt))
    .slice(0, limit);
}
export async function getPastEvents(locale?: string) {
  const now = Date.now();
  return (await all(locale))
    .filter((e) => time(e.startsAt) < now)
    .sort((a, b) => time(b.startsAt) - time(a.startsAt));
}
export async function getEventBySlug(slug: string, locale?: string) {
  return (await all(locale)).find((e) => e.slug === slug) ?? null;
}
