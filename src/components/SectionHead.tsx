import type { ReactNode } from "react";

/**
 * How every section opens: a ruled line with the section's label and its stub number, then the
 * heading, like the top of a printed ticket.
 */
export function SectionHead({ eyebrow, title, id, children, className = "" }: { eyebrow: string; title: ReactNode; id: string; children?: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <div className="stub-rule flex items-center justify-between gap-4 border-t-2 border-ink pt-3 [.on-ink_&]:border-white" data-reveal>
        <span className="meta uppercase tracking-[0.08em]">{eyebrow}</span>
        <span className="stub-no meta" aria-hidden />
      </div>
      <h2 id={id} className="mt-6 max-w-[20ch] text-[clamp(2.5rem,6.4vw,4.75rem)] leading-[0.95]" data-reveal>
        {title}
      </h2>
      {children}
    </div>
  );
}
