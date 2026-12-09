"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

const STORAGE_KEY = "color-scheme";

function getMeta(): HTMLMetaElement | null {
  return document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
}

/** Two-state theme toggle backed by <meta name="color-scheme"> and localStorage, defaulting to system preference. */
export function ThemeToggle() {
  const t = useTranslations("nav");

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const meta = getMeta();
      if (!meta) return;
      meta.content =
        event.newValue === "light" || event.newValue === "dark" ? event.newValue : "light dark";
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggle = () => {
    const meta = getMeta();
    if (!meta) return;
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const currentDark = meta.content === "dark" || (meta.content !== "light" && systemDark);
    const target = currentDark ? "light" : "dark";
    const matchesSystem = (target === "dark") === systemDark;
    try {
      if (matchesSystem) localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, target);
    } catch {
      // Ignore storage errors when site data is restricted.
    }
    meta.content = matchesSystem ? "light dark" : target;
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-sm border border-gold-500/60 px-2.5 text-brand transition-colors hover:border-brand hover:bg-surface"
    >
      <span className="theme-when-light items-center">
        <Moon aria-hidden="true" className="size-4" />
        <span className="sr-only">{t("switchToDark")}</span>
      </span>
      <span className="theme-when-dark items-center">
        <Sun aria-hidden="true" className="size-4" />
        <span className="sr-only">{t("switchToLight")}</span>
      </span>
    </button>
  );
}
