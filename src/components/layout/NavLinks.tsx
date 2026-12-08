"use client";

import { useTranslations } from "next-intl";
import { useRef } from "react";
import { Menu } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { navItems } from "@/config/site";

export function NavLinks() {
  const t = useTranslations("nav");
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => menu.current?.removeAttribute("open");
  const current = (href: string) =>
    path === href || path.startsWith(`${href}/`) ? "page" : undefined;

  return (
    <>
      <nav aria-label={t("main")} className="hidden items-center gap-6 lg:flex">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current(item.href)}
            className="border-b-2 border-transparent py-1 font-medium hover:border-gold-500 aria-[current=page]:border-green-700 aria-[current=page]:text-green-700"
          >
            {t(item.key)}
          </Link>
        ))}
        <Link
          href="/join"
          aria-current={current("/join")}
          className="btn btn-primary min-h-11 px-5"
        >
          {t("join")}
        </Link>
      </nav>

      <details
        ref={menu}
        className="group lg:hidden"
        onKeyDown={(e) => {
          if (e.key !== "Escape") return;
          close();
          menu.current?.querySelector("summary")?.focus();
        }}
      >
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-sm border-2 border-green-700 px-3 font-bold text-green-700 [&::-webkit-details-marker]:hidden">
          <Menu aria-hidden="true" className="size-5" />
          {t("menu")}
        </summary>
        <nav
          aria-label={t("main")}
          className="absolute inset-x-0 top-full border-b-4 border-green-700 bg-white px-5 pb-4 shadow-lg"
        >
          {[...navItems, { href: "/join", key: "join" } as const].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              aria-current={current(item.href)}
              className="flex min-h-12 items-center border-b border-green-100 text-xl last:border-0 aria-[current=page]:font-bold aria-[current=page]:text-green-700"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>
      </details>
    </>
  );
}
