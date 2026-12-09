import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/ui/PageHeader";
import { EventList } from "@/features/events/EventList";
import { getPastEvents, getUpcomingEvents } from "@/features/events/repository";
import { initLocale, pageMeta, type Params } from "@/lib/page";

export const revalidate = 3600;

export async function generateMetadata({ params }: Params) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "events" });
  return pageMeta(t("metaTitle"), t("metaDescription"), "/events");
}

export default async function Events({ params }: Params) {
  await initLocale(params);
  const [t, upcoming, past] = await Promise.all([
    getTranslations("events"),
    getUpcomingEvents(),
    getPastEvents(),
  ]);
  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} />
      <div className="wrap section max-w-4xl">
        <h2 className="mb-8">{t("upcoming")}</h2>
        <EventList events={upcoming} empty={t("emptyUpcoming")} />
        <h2 className="mt-20 mb-8">{t("past")}</h2>
        <EventList events={past} empty={t("emptyPast")} />
      </div>
    </>
  );
}
