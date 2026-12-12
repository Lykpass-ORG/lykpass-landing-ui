"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Boris } from "./Boris";
import type { Dictionary } from "@/i18n/dictionaries";
import { appLink } from "@/lib/site";

type Demo = Dictionary["boris"]["demo"];

/** Where each answer's button leads in the app, per side and question. */
const PATHS = [
  ["/events", "/tickets", "/support"],
  ["/organizer", "", "/organizer"],
];
const THINK_MS = 900;
const NEXT_MS = 7000;

/**
 * Boris at work: who is asking on one side, a conversation on the other. The questions are the ones
 * the app suggests and the answers are worded as the app words them, over the sample events of the
 * screenshots. It plays through the questions by itself until someone picks one.
 */
export function BorisDemo({ t, locale }: { t: Demo; locale: string }) {
  const [side, setSide] = useState(0);
  const [ask, setAsk] = useState(0);
  const [thinking, setThinking] = useState(false);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Boris thinks for a moment before each answer.
  useEffect(() => {
    if (!thinking) return;
    const id = window.setTimeout(() => setThinking(false), THINK_MS);
    return () => window.clearTimeout(id);
  }, [thinking, side, ask]);

  const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const show = (s: number, a: number) => {
    setSide(s);
    setAsk(a);
    setThinking(!still());
  };

  useEffect(() => {
    if (!auto || !inView || thinking || still()) return;
    const id = window.setTimeout(() => show(side, (ask + 1) % t.sides[side].asks.length), NEXT_MS);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, inView, thinking, side, ask]);

  const pick = (s: number, a: number) => {
    setAuto(false);
    show(s, a);
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + t.sides.length) % t.sides.length;
    pick(next, 0);
    tabs.current[next]?.focus();
  };

  const current = t.sides[side];
  const answer = current.asks[ask];
  const path = PATHS[side]?.[ask];

  return (
    <div ref={wrap} className="grid items-start gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] xl:gap-x-24">
      <div role="tablist" aria-orientation="vertical" className="border-b border-line">
        {t.sides.map((s, i) => {
          const on = i === side;
          return (
            <button
              key={s.tab}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`boris-tab-${i}`}
              aria-selected={on}
              aria-controls="boris-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => pick(i, 0)}
              onKeyDown={(e) => onKey(e, i)}
              className="group relative block w-full border-t border-line py-5 text-left sm:py-6"
            >
              <span className={`meta transition-colors ${on ? "text-brand-ink" : ""}`}>
                {String(i + 1).padStart(2, "0")} · {s.tab}
              </span>
              <span
                className={`mt-2 block font-[family-name:var(--font-display)] text-[1.75rem] font-semibold leading-[1.02] transition-colors duration-200 sm:text-[2.1rem] xl:text-[2.35rem] ${
                  on ? "text-ink" : "text-mute group-hover:text-ink"
                }`}
              >
                {s.title}
              </span>
              <span className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)] ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <span className="overflow-hidden">
                  <span className="block max-w-[32rem] pt-3 text-[1.02rem] leading-relaxed text-mute">{s.body}</span>
                </span>
              </span>
              {on && <span aria-hidden className="absolute inset-x-0 -top-px h-0.5 bg-brand" />}
            </button>
          );
        })}
      </div>

      <div className="min-w-0">
        <div id="boris-panel" role="tabpanel" aria-labelledby={`boris-tab-${side}`} className="overflow-hidden rounded-panel border border-line bg-surface shadow-lift">
          <div className="flex items-center gap-3 border-b border-line px-4 py-3.5 sm:px-6">
            <Boris size={40} thinking={thinking} />
            <div className="min-w-0">
              <p className="font-[family-name:var(--font-display)] text-[1.45rem] font-semibold leading-none">Boris</p>
              <p className="meta mt-1 leading-snug">{current.status}</p>
            </div>
            <span className="ml-auto shrink-0 whitespace-nowrap rounded-tag bg-tint px-2.5 py-1 text-xs font-semibold text-brand-ink">{t.ai}</span>
          </div>

          <div role="log" aria-live="polite" aria-label={t.label} className="flex min-h-[21rem] flex-col gap-4 px-4 py-6 sm:min-h-[18.5rem] sm:px-6">
            <p key={`q-${side}-${ask}`} className="shot-in ml-auto w-fit max-w-[88%] rounded-card rounded-br-[4px] bg-ink px-4 py-2.5 text-[0.98rem] font-medium leading-snug text-paper">
              {answer.q}
            </p>

            {thinking ? (
              <p className="flex w-fit items-center gap-1.5 rounded-card rounded-bl-[4px] bg-tint px-4 py-4">
                <span className="sr-only">{t.thinking}</span>
                <span aria-hidden className="boris-dot" />
                <span aria-hidden className="boris-dot" style={{ animationDelay: "0.15s" }} />
                <span aria-hidden className="boris-dot" style={{ animationDelay: "0.3s" }} />
              </p>
            ) : (
              <div key={`a-${side}-${ask}`} className="shot-in w-fit max-w-[92%] rounded-card rounded-bl-[4px] bg-tint px-4 py-3.5">
                {answer.tags.length > 0 && (
                  <>
                    <p className="meta">{t.understood}</p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {answer.tags.map((tag) => (
                        <li key={tag} className="rounded-tag border border-line-strong bg-surface px-2.5 py-1 text-[0.85rem] font-medium">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {answer.event && (
                  <div className="mt-3 flex items-stretch overflow-hidden rounded-ctl border border-line bg-surface">
                    <span aria-hidden className="w-1.5 shrink-0 bg-brand" />
                    <div className="min-w-0 px-3.5 py-2.5">
                      <p className="font-[family-name:var(--font-display)] text-[1.3rem] font-semibold leading-tight">{answer.event}</p>
                      <p className="meta mt-1">{answer.eventMeta}</p>
                    </div>
                  </div>
                )}
                {answer.a && <p className="text-[0.98rem] leading-relaxed">{answer.a}</p>}
                {answer.basis && (
                  <p className="meta mt-2.5">
                    {t.basedOn} {answer.basis}
                  </p>
                )}
                {answer.action && path && (
                  <a href={appLink(path, locale)} className="btn mt-3 min-h-[2.25rem] bg-surface px-3 py-1.5 text-[0.88rem] text-ink hover:bg-paper">
                    {answer.action}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="perf-x px-4 py-4 sm:px-6">
            <p className="meta uppercase tracking-[0.08em]">{t.suggestions}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {current.asks.map((a, i) => {
                const on = i === ask;
                return (
                  <li key={a.q} className="min-w-0">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => pick(side, i)}
                      className={`max-w-full rounded-ctl border px-3 py-2 text-left text-[0.9rem] font-medium leading-snug transition-colors duration-150 ${
                        on ? "border-ink bg-tint text-ink" : "border-line-strong text-mute hover:border-ink hover:text-ink"
                      }`}
                    >
                      {a.q}
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="meta mt-4">{current.note}</p>
          </div>
        </div>
        <p className="meta mt-4">{t.sample}</p>
      </div>
    </div>
  );
}
