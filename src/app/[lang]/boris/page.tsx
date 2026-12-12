import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Boris } from "@/components/Boris";
import { BorisDemo } from "@/components/BorisDemo";
import { Details } from "@/components/Details";
import { FaqJsonLd, FaqList } from "@/components/Faq";
import { SectionHead } from "@/components/SectionHead";
import { CtaDoors } from "@/components/CtaDoors";
import { RevealObserver } from "@/components/SmoothScroll";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { appLink } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/boris">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getDictionary(lang).pagesMeta.boris;
  return pageMetadata(lang, "/boris", m.title, m.description);
}

/** Boris's own page: who it is, what it does on each side of the door, and the rules it keeps. */
export default async function BorisPage({ params }: PageProps<"/[lang]/boris">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const b = t.boris;
  const p = b.page;

  return (
    <>
      <FaqJsonLd items={p.faq.items} lang={lang} />

      <section aria-labelledby="page-title" className="mx-auto grid max-w-[82rem] items-center gap-x-16 gap-y-12 px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-36 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
        <div className="min-w-0">
          <p className="hero-rise meta uppercase tracking-[0.1em]">{b.eyebrow}</p>
          <h1 id="page-title" className="hero-rise mt-5 max-w-[12ch] text-[clamp(3.2rem,9.5vw,7rem)] leading-[0.92]" style={{ ["--d" as string]: "60ms" }}>
            {p.title}
          </h1>
          <p className="hero-rise mt-6 max-w-[36rem] text-[1.08rem] leading-relaxed text-mute sm:text-[1.2rem]" style={{ ["--d" as string]: "140ms" }}>
            {p.sub}
          </p>
          <div className="hero-rise mt-8 flex flex-wrap gap-3" style={{ ["--d" as string]: "220ms" }}>
            <a href={appLink("/events", lang)} className="btn btn-brand btn-lg btn-block-sm">
              {t.common.findEvents}
              <ArrowRight className="arrow h-4 w-4" aria-hidden />
            </a>
            <a href={appLink("/organizer", lang)} className="btn btn-outline btn-lg btn-block-sm">
              {t.common.createEvent}
            </a>
          </div>
        </div>

        {/* Boris on a ticket of its own: the face above the tear line, the name on the stub. */}
        <div className="hero-rise relative mx-auto w-full max-w-[24rem] rounded-panel bg-tint lg:max-w-none" style={{ ["--d" as string]: "260ms" }}>
          <div className="flex justify-center px-8 pb-10 pt-16 sm:pt-20">
            <Boris size={200} grounded track title={b.alt} className="h-[160px] w-[160px] sm:h-[200px] sm:w-[200px]" />
          </div>
          <div className="relative">
            <span aria-hidden className="ticket-notch ticket-notch-l -top-2" />
            <span aria-hidden className="ticket-notch ticket-notch-r -top-2" />
            <div className="perf-x px-6 py-6 text-center sm:px-8">
              <p className="font-[family-name:var(--font-display)] text-[2rem] font-semibold leading-none sm:text-[2.3rem]">{p.hello}</p>
              <p className="meta mt-2.5 uppercase tracking-[0.08em]">{p.helloMeta}</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="demo-title" className="mx-auto max-w-[82rem] px-5 pb-20 sm:px-8 sm:pb-28">
        <SectionHead eyebrow={p.demoEyebrow} title={p.demoTitle} id="demo-title" />
        <div className="mt-10 sm:mt-14" data-reveal>
          <BorisDemo t={b.demo} locale={lang} />
        </div>
      </section>

      <section aria-labelledby="does-title" className="on-ink bg-night py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
          <SectionHead eyebrow={p.doesEyebrow} title={p.doesTitle} id="does-title" />
          <div className="mt-12 grid gap-x-16 gap-y-14 sm:mt-16 lg:grid-cols-2">
            {[p.going, p.running].map((group, g) => (
              <div key={group.title} data-reveal style={{ ["--reveal-delay" as string]: `${g * 80}ms` }}>
                <h3 className="text-[2.2rem] leading-none text-brand sm:text-[2.6rem]">{group.title}</h3>
                <dl className="mt-6 border-b border-white/15">
                  {group.items.map((it, i) => (
                    <div key={it.title} className="grid gap-x-5 border-t border-white/15 py-5 sm:grid-cols-[2.5rem_1fr]">
                      <span className="meta pt-1.5" aria-hidden>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <dt className="font-[family-name:var(--font-display)] text-[1.6rem] font-semibold leading-[1.05]">{it.title}</dt>
                        <dd className="mt-2 max-w-[34rem] text-[1rem] leading-relaxed text-mute-on-ink">{it.body}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Details eyebrow={p.rules.eyebrow} title={p.rules.title} items={p.rules.items} id="rules-title" />

      <section aria-labelledby="faq-title" className="mx-auto max-w-[82rem] px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead eyebrow={p.faq.eyebrow} title={p.faq.title} id="faq-title" className="lg:sticky lg:top-24 lg:self-start" />
          <div data-reveal>
            <FaqList items={p.faq.items} />
          </div>
        </div>
      </section>

      <CtaDoors t={t} locale={lang} />
      <RevealObserver />
    </>
  );
}
