import type { ReactNode } from "react";

/**
 * A desktop screenshot on a phone: instead of shrinking it until nothing can be read, it keeps a
 * readable width and slides sideways under the thumb. From tablets up it simply fills its column.
 */
export function Pannable({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`hide-scrollbar -mx-5 overflow-x-auto overscroll-x-contain px-5 pb-10 sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0 ${className}`}>
      <div className="min-w-[38rem] sm:min-w-0">{children}</div>
    </div>
  );
}
