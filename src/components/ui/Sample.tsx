import { useTranslations } from "next-intl";

/** Shown on placeholder records so visitors never mistake them for real news. */
export function Sample({ show }: { show: boolean }) {
  const t = useTranslations("common");
  if (!show) return null;
  return (
    <span className="inline-block rounded-sm border border-dashed border-gold-700 px-1.5 text-sm leading-5 text-gold-700">
      {t("sample")}
    </span>
  );
}
