import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FeatureRows, type FeatureRow } from "@/components/FeatureRows";
import { SectionHead } from "@/components/SectionHead";
import { BorisNote } from "@/components/BorisNote";
import { Where } from "@/components/Where";
import { CtaDoors } from "@/components/CtaDoors";
import { RevealObserver } from "@/components/SmoothScroll";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import type { ShotName } from "@/lib/shots";
import { appLink } from "@/lib/site";

const SCREENS: { shot: ShotName; url: string }[] = [
  { shot: "d-create", url: "app.lykpass.com/organizer/new" },
  { shot: "d-dashboard", url: "app.lykpass.com/organizer" },
  { shot: "d-coupons", url: "app.lykpass.com/organizer/coupons" },
  { shot: "d-attendees", url: "app.lykpass.com/organizer/attendees" },
  { shot: "d-payouts", url: "app.lykpass.com/organizer/payouts" },
  { shot: "d-marketing", url: "app.lykpass.com/organizer/marketing" },
  { shot: "d-team", url: "app.lykpass.com/organizer/team" },
];

export async function generateMetadata({ params }: PageProps<"/[lang]/organizers">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getDictionary(lang).pagesMeta.organizers;
  return pageMetadata(lang, "/organizers", m.title, m.description);
}

export default async function Organizers({ params }: PageProps<"/[lang]/organizers">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const rows: FeatureRow[] = t.organizers.rows.map((r, i) => ({ ...r, ...SCREENS[i] }));
  const fees = t.organizers.fees;

  return (
    <>
      <PageHero eyebrow={t.organizers.eyebrow} title={t.organizers.title} sub={t.organizers.sub}>
        <a href={appLink("/organizer", lang)} className="btn btn-brand btn-lg btn-block-sm">
          {t.common.createEvent}
          <ArrowRight className="arrow h-4 w-4" aria-hidden />
        </a>
        <a href="#inside" className="btn btn-outline btn-lg btn-block-sm">
          {t.organizers.secondary}
          <ArrowDown className="h-4 w-4" aria-hidden />
        </a>
      </PageHero>

      <div id="inside">
        <FeatureRows rows={rows} alts={t.shots} locale={lang} />
        <p className="meta mx-auto max-w-[82rem] px-5 sm:px-8">{t.common.sample}</p>
      </div>
      <BorisNote {...t.boris.notes.organizers} more={t.boris.more} locale={lang} />

      <section aria-labelledby="fees-title" className="mx-auto max-w-[82rem] px-5 py-20 sm:px-8 sm:py-28">
        <SectionHead eyebrow={fees.eyebrow} title={fees.title} id="fees-title" />
        <dl className="mt-12 grid rounded-card border border-line bg-surface md:grid-cols-3" data-reveal>
          {fees.items.map((f, i) => (
            <div key={f.title} className={`px-6 py-7 sm:px-8 sm:py-9 ${i ? "border-t-[1.5px] border-dashed border-line-strong md:border-l-[1.5px] md:border-t-0" : ""}`}>
              <dt className="meta uppercase tracking-[0.08em]">{f.title}</dt>
              <dd className="mt-3">
                <span className="block font-[family-name:var(--font-display)] text-[2.3rem] font-semibold leading-none sm:text-[2.7rem]">{f.value}</span>
                <span className="mt-3 block text-[0.98rem] leading-relaxed text-mute">{f.body}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Where t={t} locale={lang} />
      <div className="h-16 sm:h-24" />
      <CtaDoors t={t} locale={lang} />
      <RevealObserver />
    </>
  );
}
