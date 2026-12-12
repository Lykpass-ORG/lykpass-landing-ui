"use client";

import { useEffect, useRef, useState } from "react";
import { PhoneFrame } from "./Frames";
import { Shot } from "./Shot";
import type { ShotName } from "@/lib/shots";

const SHOTS: ShotName[] = ["m-discover", "m-event", "m-checkout", "m-ticket"];
const STEP_MS = 5500;

type Step = { tab: string; title: string; body: string };

/**
 * The attendee's path in four screens. On laptops it is a set of tabs beside one phone, moving on by
 * itself until someone picks a step; on phones it is a row to swipe through, one phone per step.
 */
export function GoingSteps({ steps, alts, locale }: { steps: Step[]; alts: Record<string, string>; locale: string }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [auto, inView, active, steps.length]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + steps.length) % steps.length;
    pick(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      {/* Laptops and up */}
      <div ref={wrap} className="hidden items-center gap-16 lg:grid lg:grid-cols-[1fr_auto] xl:gap-24">
        <div role="tablist" aria-orientation="vertical" className="border-b border-line">
          {steps.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.tab}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`going-tab-${i}`}
                aria-selected={on}
                aria-controls="going-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => pick(i)}
                onKeyDown={(e) => onKey(e, i)}
                className="group relative grid w-full grid-cols-[3.5rem_1fr] gap-x-4 border-t border-line py-6 text-left"
              >
                <span className={`meta pt-1.5 transition-colors ${on ? "text-brand-ink" : ""}`}>
                  {String(i + 1).padStart(2, "0")} · {s.tab}
                </span>
                <span className="min-w-0">
                  <span
                    className={`block font-[family-name:var(--font-display)] text-[2rem] font-semibold leading-[1.02] transition-colors duration-200 xl:text-[2.35rem] ${
                      on ? "text-ink" : "text-mute group-hover:text-ink"
                    }`}
                  >
                    {s.title}
                  </span>
                  <span className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)] ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <span className="overflow-hidden">
                      <span className="block max-w-[30rem] pt-3 text-[1.05rem] leading-relaxed text-mute">{s.body}</span>
                    </span>
                  </span>
                </span>
                {on && (
                  <span aria-hidden className="absolute inset-x-0 -top-px h-0.5 overflow-hidden">
                    <span key={`${i}-${auto && inView}`} className={`block h-full origin-left bg-brand ${auto && inView ? "step-fill" : ""}`} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <div id="going-panel" role="tabpanel" aria-labelledby={`going-tab-${active}`} className="relative rounded-panel bg-tint px-14 py-10 xl:px-20">
          <PhoneFrame className="w-[17.5rem] xl:w-[19rem]">
            <div key={active} className="shot-in">
              <Shot name={SHOTS[active]} locale={locale} alt={alts[SHOTS[active]]} sizes="20rem" />
            </div>
          </PhoneFrame>
        </div>
      </div>

      {/* Phones and tablets: swipe through the steps */}
      <ol className="hide-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-5 pb-2 lg:hidden">
        {steps.map((s, i) => (
          <li key={s.tab} className="w-[78%] max-w-[21rem] shrink-0 snap-center sm:w-[19rem]">
            <div className="rounded-panel bg-tint px-8 pb-0 pt-8">
              <div className="overflow-hidden rounded-t-[2rem]" style={{ maxHeight: "24rem" }}>
                <PhoneFrame>
                  <Shot name={SHOTS[i]} locale={locale} alt={alts[SHOTS[i]]} sizes="(min-width: 640px) 16rem, 60vw" />
                </PhoneFrame>
              </div>
            </div>
            <p className="meta mt-5 text-brand-ink">
              {String(i + 1).padStart(2, "0")} · {s.tab}
            </p>
            <h3 className="mt-2 text-[1.7rem] leading-[1.03]">{s.title}</h3>
            <p className="mt-2.5 text-[1rem] leading-relaxed text-mute">{s.body}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
