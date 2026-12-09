import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/ui/PageHeader";
import { NewsList } from "@/features/news/NewsList";
import { getNews } from "@/features/news/repository";
import { initLocale, pageMeta, type Params } from "@/lib/page";

export async function generateMetadata({ params }: Params) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "news" });
  return pageMeta(t("metaTitle"), t("metaDescription"), "/news");
}

export default async function News({ params }: Params) {
  await initLocale(params);
  const [t, articles] = await Promise.all([getTranslations("news"), getNews()]);
  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} />
      <div className="wrap section max-w-4xl">
        <NewsList articles={articles} level="h2" />
      </div>
    </>
  );
}
