"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import type { Lang } from "./content";

const options: { value: Lang; short: string; full: string }[] = [
  { value: "en", short: "EN", full: "EN" },
  { value: "ja", short: "JA", full: "日本語" },
];

/** EN / 日本語 pill switch with a sliding highlight. */
export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language"
      className={`relative inline-flex items-center rounded-full border border-border/60 bg-card/60 p-0.5 text-xs font-semibold ${className}`}
    >
      {options.map((option) => {
        const active = lang === option.value;
        return (
          <button
            key={option.value}
            type="button"
            lang={option.value}
            aria-pressed={active}
            onClick={() => setLang(option.value)}
            className={`relative rounded-full px-2.5 py-1.5 transition-colors ${
              active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {active && (
              <motion.span
                layoutId="lang-toggle-pill"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan to-accent"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative sm:hidden">{option.short}</span>
            <span className="relative hidden sm:inline">{option.full}</span>
          </button>
        );
      })}
    </div>
  );
}
