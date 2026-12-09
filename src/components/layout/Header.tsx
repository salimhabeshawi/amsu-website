import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { NavLinks } from "./NavLinks";

export function Header() {
  const m = useTranslations("meta");
  const nav = useTranslations("nav");
  return (
    <header className="sticky top-0 z-40 border-b border-gold-500/50 bg-canvas">
      <div className="wrap flex min-h-18 items-center justify-between gap-4 py-2">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/images/emblem.png" alt="" width={48} height={48} priority />
          <span className="font-display text-2xl font-bold text-brand">
            {m("shortName")}
            <span className="sr-only">
              , {m("siteName")}, {nav("home")}
            </span>
          </span>
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
