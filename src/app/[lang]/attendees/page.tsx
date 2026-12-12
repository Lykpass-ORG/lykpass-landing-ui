import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FeatureRows, type FeatureRow } from "@/components/FeatureRows";
import { Details } from "@/components/Details";
import { BorisNote } from "@/components/BorisNote";
import { CtaDoors } from "@/components/CtaDoors";
import { RevealObserver } from "@/components/SmoothScroll";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import type { ShotName } from "@/lib/shots";
import { appLink } from "@/lib/site";

const SCREENS: { shot: ShotName; url?: string }[] = [
  { shot: "d-discover", url: "app.lykpass.com/events" },
  { shot: "d-event", url: "app.lykpass.com/events" },
  { shot: "m-checkout" },
  { shot: "m-ticket" },
];

export async function generateMetadata({ params }: PageProps<"/[lang]/attendees">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getDictionary(lang).pagesMeta.attendees;
  return pageMetadata(lang, "/attendees", m.title, m.description);
}

export default async function Attendees({ params }: PageProps<"/[lang]/attendees">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const rows: FeatureRow[] = t.attendees.rows.map((r, i) => ({ ...r, ...SCREENS[i] }));
  // What happens when plans change: the home page's facts minus the ones this page has already told.
  const extras = t.details.items.filter((_, i) => i !== 0 && i !== 4);

  return (
    <>
      <PageHero eyebrow={t.attendees.eyebrow} title={t.attendees.title} sub={t.attendees.sub}>
        <a href={appLink("/events", lang)} className="btn btn-brand btn-lg btn-block-sm">
          {t.common.findEvents}
          <ArrowRight className="arrow h-4 w-4" aria-hidden />
        </a>
        <Link href={`/${lang}/help`} className="btn btn-outline btn-lg btn-block-sm">
          {t.nav.help}
        </Link>
      </PageHero>
      <FeatureRows rows={rows} alts={t.shots} locale={lang} />
      <p className="meta mx-auto max-w-[82rem] px-5 sm:px-8">{t.common.sample}</p>
      <BorisNote {...t.boris.notes.attendees} more={t.boris.more} locale={lang} />
      <Details eyebrow={t.details.eyebrow} title={t.attendees.moreTitle} items={extras} />
      <CtaDoors t={t} locale={lang} />
      <RevealObserver />
    </>
  );
}
