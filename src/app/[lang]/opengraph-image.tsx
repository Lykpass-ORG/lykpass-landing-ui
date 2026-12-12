import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { cardSize, renderSocialCard } from "@/lib/social-card";
import { site } from "@/lib/site";

export const alt = "Lykpass: find the event, get the ticket, walk right in. Event tickets, sold simply, with Boris, the AI assistant.";
export const size = cardSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return renderSocialCard(getDictionary(hasLocale(lang) ? lang : "en"), new URL(site.url).host);
}
