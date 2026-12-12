import type { ReactNode } from "react";

/** A browser window around a desktop screenshot: a plain bar with the app's address. */
export function BrowserFrame({ url, children, className = "" }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-card border border-line bg-surface shadow-stage ${className}`}>
      <div className="flex h-8 items-center gap-3 border-b border-line bg-tint px-3 sm:h-9" aria-hidden>
        <span className="flex shrink-0 gap-1.5">
          <i className="block h-2 w-2 rounded-full bg-ink/20 sm:h-2.5 sm:w-2.5" />
          <i className="block h-2 w-2 rounded-full bg-ink/20 sm:h-2.5 sm:w-2.5" />
          <i className="block h-2 w-2 rounded-full bg-ink/20 sm:h-2.5 sm:w-2.5" />
        </span>
        <span className="meta mx-auto min-w-0 truncate rounded-tag bg-surface px-3 py-0.5 text-[0.68rem]">{url}</span>
        <span className="w-9 shrink-0" />
      </div>
      <div className="relative aspect-[2160/1350] bg-paper">{children}</div>
    </div>
  );
}

/** A phone around a phone screenshot. The bezel stays dark in both themes, like a real one. */
export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[13%/6%] bg-[#0b1a17] p-[2.6%] shadow-stage ring-1 ring-white/10 ${className}`}>
      <div className="relative aspect-[780/1688] overflow-hidden rounded-[11%/5.2%] bg-paper">{children}</div>
    </div>
  );
}
