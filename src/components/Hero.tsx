import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrowserFrame, PhoneFrame } from "./Frames";
import { Drift } from "./Drift";
import { Shot } from "./Shot";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { appLink } from "@/lib/site";

/** Dashed dividers of the facts strip: two columns on phones, four from laptops up. */
const cell = [
  "",
  "border-l-[1.5px]",
  "border-t-[1.5px] lg:border-l-[1.5px] lg:border-t-0",
  "border-l-[1.5px] border-t-[1.5px] lg:border-t-0",
];

export function Hero({ t, locale }: { t: Dictionary; locale: Locale }) {
  // The headline is as large as its longest line allows in its column, in every language.
  const longest = Math.max(t.hero.l1.length, t.hero.l2.length, t.hero.l3.length + 1);
  const fontSize = `min(6.6rem, calc(100cqi / ${(longest * 0.435).toFixed(2)}))`;

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-16">
      <div className="mx-auto grid max-w-[82rem] items-center gap-14 px-5 pb-14 pt-10 sm:px-8 sm:pt-16 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:pb-20 lg:pt-20">
        <div className="@container min-w-0">
          <p className="hero-rise meta uppercase tracking-[0.1em]">Lykpass · {t.where.languages}</p>
          <h1 id="hero-title" className="hero-rise mt-5 leading-[0.92]" style={{ fontSize, ["--d" as string]: "60ms" }}>
            <span className="block">{t.hero.l1}</span>
            <span className="block">{t.hero.l2}</span>
            <span className="mt-[0.12em] inline-block -rotate-1 rounded-ctl bg-brand px-[0.16em] pb-[0.05em] text-on-brand">{t.hero.l3}</span>
          </h1>
          <p className="hero-rise mt-7 max-w-[34rem] text-[1.08rem] leading-relaxed text-mute sm:text-[1.2rem]" style={{ ["--d" as string]: "140ms" }}>
            {t.hero.sub}
          </p>
          <div className="hero-rise mt-8 flex flex-wrap gap-3" style={{ ["--d" as string]: "220ms" }}>
            <a href={appLink("/events", locale)} className="btn btn-brand btn-lg btn-block-sm">
              {t.common.findEvents}
              <ArrowRight className="arrow h-4 w-4" aria-hidden />
            </a>
            <Link href={`/${locale}/organizers`} className="btn btn-outline btn-lg btn-block-sm">
              {t.common.sellTickets}
            </Link>
          </div>
          <p className="hero-rise meta mt-4" style={{ ["--d" as string]: "280ms" }}>
            {t.hero.note}
          </p>
        </div>

        <div className="hero-rise relative pb-[10%] pl-[16%] sm:pl-[14%]" style={{ ["--d" as string]: "260ms" }}>
          <BrowserFrame url="app.lykpass.com/organizer">
            <Shot name="d-dashboard" locale={locale} alt={t.shots["d-dashboard"]} sizes="(min-width: 1024px) 46vw, 82vw" eager />
          </BrowserFrame>
          <Drift className="absolute bottom-0 left-0 w-[35%] sm:w-[30%]" from={18} to={-30}>
            <PhoneFrame>
              <Shot name="m-ticket" locale={locale} alt={t.shots["m-ticket"]} sizes="(min-width: 1024px) 15vw, 32vw" eager />
            </PhoneFrame>
            <span
              aria-hidden
              className="stamp absolute -right-[38%] top-[16%] rounded-ctl border-[3px] border-current px-2.5 py-0.5 font-[family-name:var(--font-display)] text-[clamp(1rem,2.4vw,1.7rem)] font-semibold uppercase tracking-[0.08em]"
            >
              {t.hero.stamp}
            </span>
          </Drift>
        </div>
      </div>

      <div className="mx-auto max-w-[82rem] px-5 pb-16 sm:px-8 sm:pb-24">
        <dl className="grid grid-cols-2 rounded-card border border-line bg-surface lg:grid-cols-4" data-reveal>
          {t.hero.strip.map((s, i) => (
            <div key={s.label} className={`min-w-0 border-dashed border-line-strong px-4 py-4 sm:px-6 sm:py-5 ${cell[i] ?? ""}`}>
              <dt className="meta uppercase tracking-[0.08em]">{s.label}</dt>
              <dd className="mt-1.5 font-[family-name:var(--font-display)] text-[1.35rem] font-semibold leading-[1.05] sm:text-[1.6rem]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
