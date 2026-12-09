import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { navItems, site } from "@/config/site";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Footer() {
  const t = useTranslations("nav");
  const m = useTranslations("meta");
  const c = useTranslations("common");
  const socials = [
    [c("telegram"), site.links.telegram],
    [site.phone, site.phone && `tel:${site.phone}`],
    [c("email"), site.email && `mailto:${site.email}`],
  ].filter(([, href]) => href);

  return (
    <footer className="border-t border-gold-500/30 bg-band text-green-100">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[auto_1fr_auto] md:gap-14">
        <div className="size-40 rounded-full bg-white p-2">
          <Image src="/images/logo.png" alt={m("logoAlt")} width={144} height={144} />
        </div>
        <div>
          <p className="font-display text-2xl font-bold text-white">{m("siteName")}</p>
          <p>{m("university")}</p>
          <p lang="ar" dir="rtl" className="mt-4 w-fit font-arabic text-xl text-gold-300">
            {site.arabicName}
          </p>
          <p className="mt-4">
            <a
              className="underline underline-offset-4 hover:text-white"
              href={site.links.masjidMap}
              target="_blank"
              rel="noopener noreferrer"
            >
              {c("ourMasjid")}
            </a>
          </p>
          {socials.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-5">
              {socials.map(([label, href]) => {
                const isExternal = href.startsWith("http");
                return (
                  <li key={label}>
                    <a
                      className="underline underline-offset-4 hover:text-white"
                      href={href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="mt-6">
            <LanguageSwitcher variant="inline" tone="dark" />
          </div>
        </div>
        <nav aria-label={t("footer")}>
          <ul className="grid grid-cols-2 gap-x-10 md:grid-cols-1">
            {[...navItems, { href: "/contact", key: "contact" } as const].map((item) => (
              <li key={item.href}>
                <Link
                  className="inline-block py-1.5 hover:text-white hover:underline"
                  href={item.href}
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
