"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/contexts/LocaleContext";
import type { Locale } from "@/i18n/types";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();

  const options: Locale[] = ["es", "en"];

  return (
    <div
      className="glass-moss flex items-center rounded-full p-1"
      role="group"
      aria-label={t.lang.switch}
    >
      {options.map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            className={`relative px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] transition-colors ${
              active ? "text-foreground" : "text-muted hover:text-foreground"
            }`}
            aria-pressed={active}
            aria-label={code === "es" ? "Español" : "English"}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                className="absolute inset-0 rounded-full bg-fern/20"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative">{t.lang[code]}</span>
          </button>
        );
      })}
    </div>
  );
}
