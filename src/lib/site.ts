// The Lykpass web app (lykpass-client), e.g. https://app.lykpass.com. Optional: when unset,
// the landing page shows no app links and only the waitlist.
const appUrl = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/$/, "") || null;

/** Absolute link into the web app, or null when NEXT_PUBLIC_APP_URL is not set. */
export function appLink(path = "/"): string | null {
  return appUrl ? `${appUrl}${path}` : null;
}

export const site = {
  name: "Lykpass",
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
