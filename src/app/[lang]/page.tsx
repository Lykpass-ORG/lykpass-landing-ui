import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { GoingSteps } from "@/components/GoingSteps";
import { RunTabs } from "@/components/RunTabs";
import { Boris } from "@/components/Boris";
import { BorisDemo } from "@/components/BorisDemo";
import { Details } from "@/components/Details";
import { Where } from "@/components/Where";
import { FaqJsonLd, FaqList } from "@/components/Faq";
import { CtaDoors } from "@/components/CtaDoors";
import { SectionHead } from "@/components/SectionHead";
import { RevealObserver } from "@/components/SmoothScroll";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { appLink } from "@/lib/site";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <FaqJsonLd items={t.faq.items} lang={lang} />
      <Hero t={t} locale={lang} />

      <section aria-labelledby="going-title" className="mx-auto max-w-[82rem] px-5 pb-20 sm:px-8 sm:pb-28">
        <SectionHead eyebrow={t.going.eyebrow} title={t.going.title} id="going-title" />
        <div className="mt-12 sm:mt-16" data-reveal>
          <GoingSteps steps={t.going.steps} alts={t.shots} locale={lang} />
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 sm:mt-14">
          <Link href={`/${lang}/attendees`} className="btn btn-night btn-lg btn-block-sm">
            {t.going.more}
            <ArrowRight className="arrow h-4 w-4" aria-hidden />
          </Link>
          <p className="meta">{t.common.sample}</p>
        </div>
      </section>

      <section aria-labelledby="run-title" className="on-ink bg-night py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
          <SectionHead eyebrow={t.run.eyebrow} title={t.run.title} id="run-title">
            <p className="mt-6 max-w-[38rem] text-[1.08rem] leading-relaxed text-mute-on-ink sm:text-[1.15rem]" data-reveal>
              {t.run.body}
            </p>
          </SectionHead>
          <div className="mt-10 sm:mt-14" data-reveal>
            <RunTabs tabs={t.run.tabs} alts={t.shots} locale={lang} />
          </div>
          <div className="mt-2 flex flex-wrap gap-3 sm:mt-12">
            <a href={appLink("/organizer", lang)} className="btn btn-brand btn-lg btn-block-sm">
              {t.common.createEvent}
              <ArrowRight className="arrow h-4 w-4" aria-hidden />
            </a>
            <Link href={`/${lang}/organizers`} className="btn btn-outline btn-lg btn-block-sm">
              {t.run.more}
            </Link>
          </div>
        </div>
      </section>

      {/* Boris, the assistant on both sides of the door, right after the two it serves. */}
      <section aria-labelledby="boris-title" className="mx-auto max-w-[82rem] px-5 pt-20 sm:px-8 sm:pt-28">
        <div className="relative">
          <SectionHead eyebrow={t.boris.eyebrow} title={t.boris.title} id="boris-title">
            <p className="mt-6 max-w-[40rem] text-[1.08rem] leading-relaxed text-mute sm:text-[1.15rem]" data-reveal>
              {t.boris.body}
            </p>
          </SectionHead>
          <Boris size={132} grounded track title={t.boris.alt} className="absolute right-2 top-14 hidden md:block lg:right-10 lg:top-16 lg:h-[168px] lg:w-[168px]" />
        </div>
        <div className="mt-10 sm:mt-14" data-reveal>
          <BorisDemo t={t.boris.demo} locale={lang} />
        </div>
        <div className="mt-8 sm:mt-10">
          <Link href={`/${lang}/boris`} className="btn btn-night btn-lg btn-block-sm">
            {t.boris.more}
            <ArrowRight className="arrow h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      <Details eyebrow={t.details.eyebrow} title={t.details.title} items={t.details.items} />
      <Where t={t} locale={lang} />

      <section aria-labelledby="faq-title" className="mx-auto max-w-[82rem] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead eyebrow={t.faq.eyebrow} title={t.faq.title} id="faq-title" className="lg:sticky lg:top-24 lg:self-start">
            <Link href={`/${lang}/help`} className="btn btn-soft mt-8" data-reveal>
              {t.faq.more}
              <ArrowRight className="arrow h-4 w-4" aria-hidden />
            </Link>
          </SectionHead>
          <div data-reveal>
            <FaqList items={t.faq.items} />
          </div>
        </div>
      </section>

      <CtaDoors t={t} locale={lang} />
      <RevealObserver />
    </>
  );
}
