import { PageHeader } from "@/components/ui/PageHeader";
import { NewsList } from "@/features/news/NewsList";
import { getNews } from "@/features/news/repository";
import { initLocale, pageMeta, type Params } from "@/lib/page";

export const metadata = pageMeta("News", "Announcements from AMSU.", "/news");

export default async function News({ params }: Params) {
  await initLocale(params);
  return (
    <>
      <PageHeader title="News" lead="Announcements from the committee and sectors." />
      <div className="wrap section max-w-4xl">
        <NewsList articles={await getNews()} level="h2" />
      </div>
    </>
  );
}
