import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { site } from "@/config/site";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-gold-500/50 bg-white">
      <div className="wrap flex min-h-18 items-center justify-between gap-4 py-2">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/images/emblem.png" alt="" width={48} height={48} priority />
          <span className="font-display text-2xl font-bold text-green-700">
            {site.shortName}
            <span className="sr-only">, {site.name}, home</span>
          </span>
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
