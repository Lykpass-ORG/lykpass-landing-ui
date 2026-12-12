import { SectionHead } from "./SectionHead";

/** Short facts set like a printed table: hairlines, a number, a name, one sentence. No cards. */
export function Details({ eyebrow, title, items, id = "details-title" }: { eyebrow: string; title: string; items: { title: string; body: string }[]; id?: string }) {
  return (
    <section aria-labelledby={id} className="mx-auto max-w-[82rem] px-5 py-20 sm:px-8 sm:py-28">
      <SectionHead eyebrow={eyebrow} title={title} id={id} />
      <dl className="mt-12 grid gap-x-10 gap-y-0 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <div key={it.title} className="border-t border-line py-6" data-reveal style={{ ["--reveal-delay" as string]: `${(i % 4) * 60}ms` }}>
            <dt>
              <span className="meta block text-brand-ink">{String(i + 1).padStart(2, "0")}</span>
              <span className="mt-2 block font-[family-name:var(--font-display)] text-[1.65rem] font-semibold leading-[1.05]">{it.title}</span>
            </dt>
            <dd className="mt-2.5 text-[0.98rem] leading-relaxed text-mute">{it.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
