import type { MetadataRoute } from "next";
import { CORE_LOCALES } from "@/i18n/routing";

const SITE_URL = "https://www.elev8incorporation.org";
// Update only when the indexed content or metadata changes.
const LAST_MODIFIED = new Date("2026-12-09");

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(CORE_LOCALES.map((locale) => [locale, `${SITE_URL}/${locale}`])),
    "x-default": `${SITE_URL}/en`,
  };

  return CORE_LOCALES.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    lastModified: LAST_MODIFIED,
    alternates: { languages },
  }));
}
