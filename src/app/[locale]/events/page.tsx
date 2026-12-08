import { PageHeader } from "@/components/ui/PageHeader";
import { EventList } from "@/features/events/EventList";
import { getPastEvents, getUpcomingEvents } from "@/features/events/repository";
import { initLocale, pageMeta, type Params } from "@/lib/page";

export const metadata = pageMeta("Events", "Upcoming and past AMSU events.", "/events");
export const revalidate = 3600;

export default async function Events({ params }: Params) {
  await initLocale(params);
  const [upcoming, past] = await Promise.all([getUpcomingEvents(), getPastEvents()]);
  return (
    <>
      <PageHeader
        title="Events"
        lead="Gatherings, tutorials and service days. Times are in East Africa Time."
      />
      <div className="wrap section max-w-4xl">
        <h2 className="mb-8">Upcoming</h2>
        <EventList events={upcoming} empty="No upcoming events yet. Check back soon." />
        <h2 className="mt-20 mb-8">Past</h2>
        <EventList events={past} empty="Past events will appear here." />
      </div>
    </>
  );
}
