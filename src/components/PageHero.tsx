import type { ReactNode } from "react";

/** The top of an inner page: its label, one large line, one sentence, and what to do next. */
export function PageHero({ eyebrow, title, sub, children, art }: { eyebrow: string; title: string; sub?: string; children?: ReactNode; art?: ReactNode }) {
  return (
    <section aria-labelledby="page-title" className="mx-auto max-w-[82rem] px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36">
      <p className="hero-rise meta uppercase tracking-[0.1em]">{eyebrow}</p>
      <h1 id="page-title" className="hero-rise mt-5 max-w-[16ch] text-[clamp(2.9rem,8.6vw,6.5rem)] leading-[0.92]" style={{ ["--d" as string]: "60ms" }}>
        {title}
      </h1>
      {sub && (
        <p className="hero-rise mt-6 max-w-[36rem] text-[1.08rem] leading-relaxed text-mute sm:text-[1.2rem]" style={{ ["--d" as string]: "140ms" }}>
          {sub}
        </p>
      )}
      {children && (
        <div className="hero-rise mt-8 flex flex-wrap gap-3" style={{ ["--d" as string]: "220ms" }}>
          {children}
        </div>
      )}
      {art && (
        <div className="hero-rise mt-14 sm:mt-20" style={{ ["--d" as string]: "280ms" }}>
          {art}
        </div>
      )}
    </section>
  );
}
