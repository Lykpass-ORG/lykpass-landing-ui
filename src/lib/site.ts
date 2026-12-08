// The Lykpass web app (lykpass-client), e.g. https://app.lykpass.com. Optional: when unset,
// the landing page shows no app links and only the waitlist.
const appUrl = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/$/, "") || null;

/**
 * Absolute link into the web app in the visitor's language, or null when NEXT_PUBLIC_APP_URL is not set.
 * The app uses the same scheme as this site (/en, /fr, /de, /es), so the language always carries over.
 */
export function appLink(path = "/", locale = "en"): string | null {
  if (!appUrl) return null;
  return `${appUrl}/${locale}${path === "/" ? "" : path}`;
}

export const site = {
  name: "Lykpass",
  /** False on staging and previews (NEXT_PUBLIC_INDEXABLE=false): robots.txt blocks crawlers and pages are noindex. */
  indexable: process.env.NEXT_PUBLIC_INDEXABLE !== "false",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lykpass.com").replace(/\/$/, ""),
  keywords: [
    "AI event discovery",
    "event tickets Nigeria",
    "events in Lagos",
    "buy event tickets",
    "event ticketing platform",
    "event management software",
    "sell tickets online",
    "virtual event tickets",
    "livestream tickets",
    "things to do this weekend",
  ],
};
