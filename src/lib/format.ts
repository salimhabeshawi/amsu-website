const zone = "Africa/Addis_Ababa";

export function formatDate(iso: string, locale: string, options?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(locale, {
    timeZone: zone,
    ...(options ?? { day: "numeric", month: "long", year: "numeric" }),
  }).format(new Date(iso));
}
