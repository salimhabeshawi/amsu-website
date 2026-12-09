"use client";

import { ChevronDown, Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const LANGUAGES: readonly { code: Locale; label: string; short: string }[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "am", label: "አማርኛ", short: "አማ" },
  { code: "ar", label: "العربية", short: "عربي" },
];

export function LanguageSwitcher({
  variant = "dropdown",
  tone = "light",
  onSelect,
}: {
  variant?: "dropdown" | "inline";
  tone?: "light" | "dark";
  onSelect?: () => void;
}) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const t = useTranslations("nav");
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (variant !== "dropdown") return;
    const onPointerDown = (event: PointerEvent) => {
      if (!detailsRef.current?.contains(event.target as Node)) {
        detailsRef.current?.removeAttribute("open");
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [variant]);

  if (variant === "inline") {
    const dark = tone === "dark";
    return (
      <div aria-label={t("language")} role="group" className="flex flex-wrap items-center gap-2">
        {LANGUAGES.map(({ code, label }) => (
          <Link
            key={code}
            href={pathname}
            locale={code}
            lang={code}
            onClick={onSelect}
            aria-current={code === locale ? "true" : undefined}
            className={
              dark
                ? "rounded-sm border border-gold-500/40 px-3 py-1.5 text-sm text-green-100 transition-colors hover:border-gold-300 hover:text-white aria-[current=true]:border-gold-300 aria-[current=true]:bg-green-700 aria-[current=true]:font-bold aria-[current=true]:text-white"
                : "rounded-sm border border-gold-500/50 px-3 py-1.5 text-sm text-ink transition-colors hover:border-brand hover:bg-surface aria-[current=true]:border-brand-solid aria-[current=true]:bg-brand-solid aria-[current=true]:font-bold aria-[current=true]:text-white"
            }
          >
            {label}
          </Link>
        ))}
      </div>
    );
  }

  const current = LANGUAGES.find((l) => l.code === locale) ?? LANGUAGES[0];

  return (
    <details
      ref={detailsRef}
      className="relative"
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        detailsRef.current?.removeAttribute("open");
        detailsRef.current?.querySelector("summary")?.focus();
      }}
    >
      <summary
        aria-label={`${t("language")}: ${current.label}`}
        className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-sm border border-gold-500/60 px-3 text-sm font-bold text-brand transition-colors hover:border-brand hover:bg-surface [&::-webkit-details-marker]:hidden"
      >
        <Globe aria-hidden="true" className="size-4 shrink-0" />
        <span lang={current.code}>{current.short}</span>
        <ChevronDown aria-hidden="true" className="size-3.5 shrink-0 opacity-75" />
      </summary>
      <div
        role="group"
        aria-label={t("language")}
        className="absolute end-0 top-full z-50 mt-2 min-w-36 rounded-sm border border-gold-500/50 bg-canvas py-1 shadow-lg"
      >
        {LANGUAGES.map(({ code, label }) => (
          <Link
            key={code}
            href={pathname}
            locale={code}
            lang={code}
            onClick={() => {
              detailsRef.current?.removeAttribute("open");
              onSelect?.();
            }}
            aria-current={code === locale ? "true" : undefined}
            className="flex items-center justify-between gap-3 px-4 py-2 text-base text-ink hover:bg-surface aria-[current=true]:bg-surface aria-[current=true]:font-bold aria-[current=true]:text-brand"
          >
            <span>{label}</span>
          </Link>
        ))}
      </div>
    </details>
  );
}
