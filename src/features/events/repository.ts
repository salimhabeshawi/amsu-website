import { events } from "@/content/events";
import { eventSchema } from "./schema";

const all = () => eventSchema.array().parse(events);
const time = (iso: string) => new Date(iso).getTime();

export async function getEvents() {
  return all();
}
export async function getUpcomingEvents(limit?: number) {
  const now = Date.now();
  return all()
    .filter((e) => time(e.startsAt) >= now)
    .sort((a, b) => time(a.startsAt) - time(b.startsAt))
    .slice(0, limit);
}
export async function getPastEvents() {
  const now = Date.now();
  return all()
    .filter((e) => time(e.startsAt) < now)
    .sort((a, b) => time(b.startsAt) - time(a.startsAt));
}
export async function getEventBySlug(slug: string) {
  return all().find((e) => e.slug === slug) ?? null;
}
