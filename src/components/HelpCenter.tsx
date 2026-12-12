"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { FaqItem } from "./Faq";
import { fill, fold } from "@/lib/text";

type Topic = { key: string; label: string; blurb: string };
type Article = { key: string; topic: string; question: string; answer: string };
type Strings = { search: string; all: string; empty: string };

/**
 * The help center: every answer on one page, narrowed by a topic or by a few words. Case and accents
 * never matter and every word typed must be found, the same rule as search in the app.
 */
export function HelpCenter({ topics, articles, strings }: { topics: Topic[]; articles: Article[]; strings: Strings }) {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState<string | null>(null);

  const hay = useMemo(() => new Map(articles.map((a) => [a.key, fold(`${a.question} ${a.answer}`)])), [articles]);
  const words = fold(q).split(/\s+/).filter(Boolean);
  const shown = articles.filter((a) => (!topic || a.topic === topic) && words.every((w) => hay.get(a.key)!.includes(w)));
  const groups = topics.map((t) => ({ ...t, items: shown.filter((a) => a.topic === t.key) })).filter((g) => g.items.length);
  const chip = (on: boolean) =>
    `min-h-11 shrink-0 whitespace-nowrap rounded-ctl px-4 py-2 text-[0.95rem] font-medium transition-colors duration-150 ${
      on ? "bg-ink text-paper" : "bg-tint text-ink hover:bg-tint-2"
    }`;

  return (
    <div>
      <div className="relative max-w-[36rem]">
        <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-[1.1rem] w-[1.1rem] -translate-y-1/2 text-mute" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={strings.search}
          aria-label={strings.search}
          enterKeyHint="search"
          className="h-14 w-full rounded-ctl border border-line-strong bg-surface pl-11 pr-12 text-[1.05rem] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-mute focus:border-ink focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--ink)_14%,transparent)] [&::-webkit-search-cancel-button]:hidden"
        />
        {q && (
          <button type="button" onClick={() => setQ("")} aria-label="×" className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-ctl text-mute hover:bg-tint hover:text-ink">
            <X className="h-4 w-4" aria-hidden />
          </button>
        )}
      </div>

      <div className="hide-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        <button type="button" aria-pressed={!topic} onClick={() => setTopic(null)} className={chip(!topic)}>
          {strings.all}
        </button>
        {topics.map((t) => (
          <button key={t.key} type="button" aria-pressed={topic === t.key} onClick={() => setTopic(topic === t.key ? null : t.key)} className={chip(topic === t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-12 space-y-14" aria-live="polite">
        {groups.map((g) => (
          <section key={g.key} aria-labelledby={`help-${g.key}`} className="grid gap-x-12 gap-y-5 lg:grid-cols-[0.42fr_1fr]">
            <div>
              <h2 id={`help-${g.key}`} className="text-[2rem] leading-none sm:text-[2.4rem]">
                {g.label}
              </h2>
              <p className="mt-2 text-[0.98rem] text-mute">{g.blurb}</p>
            </div>
            <div className="border-t border-line">
              {g.items.map((a) => (
                <FaqItem key={a.key} q={a.question}>
                  <p>{a.answer}</p>
                </FaqItem>
              ))}
            </div>
          </section>
        ))}
        {!groups.length && <p className="rounded-card bg-tint px-6 py-10 text-center text-[1.05rem] text-mute">{fill(strings.empty, { q: q.trim() })}</p>}
      </div>
    </div>
  );
}
