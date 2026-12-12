import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { appLink } from "@/lib/site";

/** The way out of every page: one ticket, torn in two. One half for people going out, one for people running events. */
export function CtaDoors({ t, locale }: { t: Dictionary; locale: Locale }) {
  const doors = [
    { ...t.cta.going, href: appLink("/events", locale), cls: "btn-brand" },
    { ...t.cta.running, href: appLink("/organizer", locale), cls: "btn-outline" },
  ];
  return (
    <section aria-labelledby="cta-title" className="px-3 pb-3 pt-4 sm:px-5 sm:pb-5">
      <div className="on-ink relative mx-auto max-w-[90rem] rounded-panel bg-night text-white" data-reveal>
        <div className="px-6 pb-12 pt-16 text-center sm:px-12 sm:pb-16 sm:pt-24">
          <p className="meta uppercase tracking-[0.1em]">Lykpass · Admit one</p>
          <h2 id="cta-title" className="mx-auto mt-5 max-w-[14ch] text-[clamp(3rem,9vw,7rem)] leading-[0.9]">
            {t.cta.title}
          </h2>
        </div>
        <div className="relative">
          <span aria-hidden className="ticket-notch ticket-notch-l -top-2" />
          <span aria-hidden className="ticket-notch ticket-notch-r -top-2" />
          <div className="grid border-t-[1.5px] border-dashed border-white/25 md:grid-cols-2">
            {doors.map((d, i) => (
              <div key={d.href} className={`flex flex-col items-start gap-5 px-6 py-10 sm:px-12 sm:py-14 ${i ? "border-t-[1.5px] border-dashed border-white/25 md:border-l-[1.5px] md:border-t-0" : ""}`}>
                <div>
                  <h3 className="text-[2.2rem] leading-none sm:text-[2.8rem]">{d.title}</h3>
                  <p className="mt-3 max-w-[26rem] text-[1.05rem] leading-relaxed text-mute-on-ink">{d.body}</p>
                </div>
                <a href={d.href} className={`btn btn-lg btn-block-sm mt-auto ${d.cls}`}>
                  {d.cta}
                  <ArrowRight className="arrow h-4 w-4" aria-hidden />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
