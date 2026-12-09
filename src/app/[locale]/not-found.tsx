import { useTranslations } from "next-intl";
import { Star } from "@/components/ui/Star";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <div className="wrap section text-center">
      <Star className="size-20" />
      <h1 className="mt-8">{t("title")}</h1>
      <p className="mx-auto mt-4 max-w-md text-xl text-muted">{t("body")}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          {t("homeButton")}
        </Link>
        <Link href="/events" className="btn btn-secondary">
          {t("eventsButton")}
        </Link>
      </div>
    </div>
  );
}
