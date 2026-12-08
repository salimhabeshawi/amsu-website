import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { navItems, site } from "@/config/site";

export function Footer() {
  const t = useTranslations("nav");
  const c = useTranslations("common");
  const socials = [
    ["Telegram", site.links.telegram],
    ["Instagram", site.links.instagram],
    ["YouTube", site.links.youtube],
    ["Email", site.email && `mailto:${site.email}`],
  ].filter(([, href]) => href);

  return (
    <footer className="bg-green-900 text-green-100">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[auto_1fr_auto] md:gap-14">
        <div className="size-40 rounded-full bg-white p-2">
          <Image src="/images/logo.png" alt={`Logo of ${site.name}`} width={144} height={144} />
        </div>
        <div>
          <p className="font-display text-2xl font-bold text-white">{site.name}</p>
          <p>{site.university}</p>
          <p lang="ar" dir="rtl" className="mt-4 w-fit font-arabic text-xl text-gold-300">
            {site.arabicName}
          </p>
          <p className="mt-4">Meeting place: {site.meetingPlace || c("toBeAnnounced")}</p>
          {socials.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-5">
              {socials.map(([label, href]) => (
                <li key={label}>
                  <a className="underline underline-offset-4 hover:text-white" href={href}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 md:grid-cols-1">
            {[...navItems, { href: "/join", key: "join" } as const].map((item) => (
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
