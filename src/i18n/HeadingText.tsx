"use client";

import { useLanguage } from "./LanguageProvider";

/**
 * Renders a section heading from `<prefix>.titleStart / titleHighlight / titleEnd`,
 * with the middle part in the brand gradient. English parts are joined with spaces;
 * Japanese parts are joined directly (Japanese does not use word spaces).
 */
export function HeadingText({ prefix }: { prefix: string }) {
  const { t, lang } = useLanguage();
  const start = t(`${prefix}.titleStart`).trim();
  const highlight = t(`${prefix}.titleHighlight`).trim();
  const endKey = `${prefix}.titleEnd`;
  const endRaw = t(endKey);
  const end = endRaw === endKey ? "" : endRaw.trim();
  const gap = lang === "ja" ? "" : " ";

  return (
    <>
      {start && `${start}${gap}`}
      <span className="gradient-text">{highlight}</span>
      {end && `${gap}${end}`}
    </>
  );
}
