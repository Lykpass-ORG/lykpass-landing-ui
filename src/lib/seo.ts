import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";
import type { PagePath } from "./site";

/** Title, description, canonical and hreflang for an inner page. The home page's come from the layout. */
export function pageMetadata(lang: Locale, path: PagePath, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])), "x-default": `/en${path}` },
    },
    openGraph: { title: `${title} · Lykpass`, description, url: `/${lang}${path}` },
    twitter: { title: `${title} · Lykpass`, description },
  };
}
