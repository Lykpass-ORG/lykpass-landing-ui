"use client";

import { useRef, useState } from "react";
import { BrowserFrame } from "./Frames";
import { Pannable } from "./Pannable";
import { Shot } from "./Shot";
import type { ShotName } from "@/lib/shots";

const SCREENS: { shot: ShotName; url: string }[] = [
  { shot: "d-dashboard", url: "app.lykpass.com/organizer" },
  { shot: "d-create", url: "app.lykpass.com/organizer/new" },
  { shot: "d-coupons", url: "app.lykpass.com/organizer/coupons" },
  { shot: "d-attendees", url: "app.lykpass.com/organizer/attendees" },
  { shot: "d-payouts", url: "app.lykpass.com/organizer/payouts" },
  { shot: "d-marketing", url: "app.lykpass.com/organizer/marketing" },
  { shot: "d-team", url: "app.lykpass.com/organizer/team" },
];

/** The organizer's tools, one screen at a time. Sits on the dark section. */
export function RunTabs({ tabs, alts, locale }: { tabs: { tab: string; body: string }[]; alts: Record<string, string>; locale: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const screen = SCREENS[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
    refs.current[next]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  };

  return (
    <div>
      <div role="tablist" className="hide-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {tabs.map((t, i) => {
          const on = i === active;
          return (
            <button
              key={t.tab}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`run-tab-${i}`}
              aria-selected={on}
              aria-controls="run-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`min-h-11 shrink-0 whitespace-nowrap rounded-ctl px-4 py-2 text-[0.95rem] font-medium transition-colors duration-150 ${
                on ? "bg-white text-[#0e2622]" : "text-white/75 ring-1 ring-inset ring-white/15 hover:bg-white/10 hover:text-white"
              }`}
            >
              {t.tab}
            </button>
          );
        })}
      </div>

      <div id="run-panel" role="tabpanel" aria-labelledby={`run-tab-${active}`} className="mt-6">
        <p key={`b-${active}`} className="shot-in min-h-[3.4rem] max-w-[40rem] text-[1.08rem] leading-relaxed text-white/85 sm:min-h-0 sm:text-[1.15rem]">
          {tabs[active].body}
        </p>
        <Pannable className="mt-7">
          <BrowserFrame url={screen.url}>
            <div key={active} className="shot-in">
              <Shot name={screen.shot} locale={locale} alt={alts[screen.shot]} sizes="(min-width: 1312px) 78rem, (min-width: 640px) 94vw, 38rem" />
            </div>
          </BrowserFrame>
        </Pannable>
      </div>
    </div>
  );
}
