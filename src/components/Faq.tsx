import type { ReactNode } from "react";
import { Plus } from "lucide-react";

/** One question that opens to its answer. Native <details>, so it works before any script loads. */
export function FaqItem({ q, children }: { q: string; children: ReactNode }) {
  return (
    <details className="group border-b border-line">
      <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-left text-[1.05rem] font-medium text-ink transition-colors hover:text-brand-ink sm:gap-6 sm:text-[1.12rem]">
        {q}
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-ctl bg-tint text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-open:rotate-45">
          <Plus className="h-4 w-4" aria-hidden />
        </span>
      </summary>
      <div className="max-w-[42rem] pb-6 pr-2 text-[1rem] leading-relaxed text-mute sm:pr-12">{children}</div>
    </details>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <FaqItem key={f.q} q={f.q}>
          <p>{f.a}</p>
        </FaqItem>
      ))}
    </div>
  );
}

/** FAQPage structured data for search engines. */
export function FaqJsonLd({ items, lang }: { items: { q: string; a: string }[]; lang: string }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />;
}
