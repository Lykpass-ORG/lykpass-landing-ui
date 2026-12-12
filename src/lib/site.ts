// The Lykpass web app (lykpass-client). Every call to action on this site leads into it.
const appUrl = (process.env.NEXT_PUBLIC_APP_URL?.trim() || "https://app.lykpass.com").replace(/\/$/, "");

/**
 * Absolute link into the web app in the visitor's language. The app uses the same scheme as this
 * site (/en, /fr, /de, /es), so the language always carries over.
 */
export function appLink(path = "/", locale = "en"): string {
  return `${appUrl}/${locale}${path === "/" ? "" : path}`;
}

/** The pages of this site, without the language prefix. "" is the home page. */
export const pages = ["", "/attendees", "/organizers", "/boris", "/help", "/terms", "/privacy"] as const;
export type PagePath = (typeof pages)[number];

export const site = {
  name: "Lykpass",
  /** False on staging and previews (NEXT_PUBLIC_INDEXABLE=false): robots.txt blocks crawlers and pages are noindex. */
  indexable: process.env.NEXT_PUBLIC_INDEXABLE !== "false",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lykpass.com").replace(/\/$/, ""),
  supportEmail: "support@lykpass.com",
  keywords: [
    "event tickets",
    "buy event tickets",
    "sell tickets online",
    "event ticketing platform",
    "event management software",
    "events in Lagos",
    "events in Accra",
    "events in Berlin",
    "online event tickets",
    "ticket scanner",
    "AI event assistant",
  ],
};
