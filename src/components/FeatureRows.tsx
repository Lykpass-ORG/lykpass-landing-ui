import { BrowserFrame, PhoneFrame } from "./Frames";
import { Pannable } from "./Pannable";
import { Shot } from "./Shot";
import type { ShotName } from "@/lib/shots";

export type FeatureRow = { title: string; body: string; points: string[]; shot: ShotName; url?: string };

/** A page's features, one per row: what it is on one side, the real screen on the other, sides alternating. */
export function FeatureRows({ rows, alts, locale }: { rows: FeatureRow[]; alts: Record<string, string>; locale: string }) {
  return (
    <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
      {rows.map((r, i) => {
        const phone = r.shot.startsWith("m-");
        const flip = i % 2 === 1;
        return (
          <article
            key={r.title}
            className={`grid items-center gap-x-12 gap-y-9 border-t border-line py-14 sm:py-20 lg:gap-x-16 ${phone ? "lg:grid-cols-2" : "lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]"} ${
              flip && !phone ? "lg:grid-cols-[minmax(0,0.58fr)_minmax(0,0.42fr)]" : ""
            }`}
          >
            <div className={`min-w-0 ${flip ? "lg:order-2" : ""}`} data-reveal>
              <p className="meta text-brand-ink">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-3 max-w-[16ch] text-[clamp(2.1rem,4.6vw,3.4rem)] leading-[0.98]">{r.title}</h2>
              <p className="mt-4 max-w-[30rem] text-[1.08rem] leading-relaxed text-mute">{r.body}</p>
              <ul className="mt-6 max-w-[30rem] border-b border-line">
                {r.points.map((p) => (
                  <li key={p} className="flex gap-3 border-t border-line py-3 text-[0.98rem] font-medium">
                    <span aria-hidden className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`min-w-0 ${flip ? "lg:order-1" : ""}`} data-reveal style={{ ["--reveal-delay" as string]: "80ms" }}>
              {phone ? (
                <div className="flex justify-center rounded-panel bg-tint px-8 py-10 sm:py-14">
                  <PhoneFrame className="w-[min(100%,17rem)] sm:w-[18.5rem]">
                    <Shot name={r.shot} locale={locale} alt={alts[r.shot]} sizes="19rem" />
                  </PhoneFrame>
                </div>
              ) : (
                <Pannable>
                  <BrowserFrame url={r.url ?? "app.lykpass.com"}>
                    <Shot name={r.shot} locale={locale} alt={alts[r.shot]} sizes="(min-width: 1312px) 46rem, (min-width: 1024px) 56vw, (min-width: 640px) 92vw, 38rem" />
                  </BrowserFrame>
                </Pannable>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
