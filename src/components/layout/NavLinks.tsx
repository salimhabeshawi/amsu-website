"use client";

import { useTranslations } from "next-intl";
import { useRef } from "react";
import { Menu } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { navItems } from "@/config/site";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export function NavLinks() {
  const t = useTranslations("nav");
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => menu.current?.removeAttribute("open");
  const current = (href: string) =>
    path === href || path.startsWith(`${href}/`) ? "page" : undefined;

  return (
    <>
      <nav aria-label={t("main")} className="hidden items-center gap-5 lg:flex">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current(item.href)}
            className="border-b-2 border-transparent py-1 font-medium hover:border-gold-500 aria-[current=page]:border-brand aria-[current=page]:text-brand"
          >
            {t(item.key)}
          </Link>
        ))}
        <Link
          href="/contact"
          aria-current={current("/contact")}
          className="btn btn-primary min-h-11 px-5"
        >
          {t("contact")}
        </Link>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </nav>

      <div className="flex items-center gap-2 lg:hidden">
        <ThemeToggle />
        <details
          ref={menu}
          className="group"
          onKeyDown={(e) => {
            if (e.key !== "Escape") return;
            close();
            menu.current?.querySelector("summary")?.focus();
          }}
        >
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-sm border-2 border-brand px-3 font-bold text-brand [&::-webkit-details-marker]:hidden">
            <Menu aria-hidden="true" className="size-5" />
            {t("menu")}
          </summary>
          <nav
            aria-label={t("main")}
            className="absolute inset-x-0 top-full border-b-4 border-brand bg-canvas px-5 pb-4 shadow-lg"
          >
            {[...navItems, { href: "/contact", key: "contact" } as const].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                aria-current={current(item.href)}
                className="flex min-h-12 items-center border-b border-line text-xl last:border-0 aria-[current=page]:font-bold aria-[current=page]:text-brand"
              >
                {t(item.key)}
              </Link>
            ))}
            <div className="mt-3 border-t border-line pt-3">
              <p className="mb-2 text-sm font-medium text-muted">{t("language")}</p>
              <LanguageSwitcher variant="inline" onSelect={close} />
            </div>
          </nav>
        </details>
      </div>
    </>
  );
}
