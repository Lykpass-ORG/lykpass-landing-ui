import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { pages, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((path) => {
    const languages = Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`]));
    return locales.map((l) => ({
      url: `${site.url}/${l}${path}`,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? (l === "en" ? 1 : 0.9) : path === "/terms" || path === "/privacy" ? 0.3 : 0.7,
      alternates: { languages },
      ...(path === "" ? { images: [`${site.url}/${l}/opengraph-image`] } : {}),
    }));
  });
}
