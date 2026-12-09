import { getTranslations } from "next-intl/server";

/** Overlays per-key translations from a message namespace onto validated records. */
export async function localizeByKey<T extends Record<string, unknown>>(
  items: readonly T[],
  namespace: string,
  keyOf: (item: T) => string,
  locale?: string,
): Promise<T[]> {
  const t = locale
    ? await getTranslations({ locale, namespace })
    : await getTranslations(namespace);
  const localized = t.raw("items") as Record<string, Partial<T>> | undefined;
  if (!localized) return [...items];
  return items.map((item) => {
    const copy = localized[keyOf(item)];
    return copy ? { ...item, ...copy } : item;
  });
}
