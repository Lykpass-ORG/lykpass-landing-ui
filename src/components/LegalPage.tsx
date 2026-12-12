import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { getLegalDocument } from "@/lib/api";
import { parseLegalBody, plainTitle, readingMinutes, type LegalInline } from "@/lib/legal";
import { appLink } from "@/lib/site";
import { fill } from "@/lib/text";

const linkCls = "font-medium text-ink underline decoration-ink/30 underline-offset-[3px] transition-colors duration-150 hover:decoration-brand [overflow-wrap:anywhere]";

/** Links inside a document point at the app's legal pages; the two documents this site carries stay here. */
function siteHref(href: string, locale: Locale) {
  if (href.startsWith("#")) return href;
  const [path, hash] = href.split("#");
  const tail = hash ? `#${hash}` : "";
  if (path === "/legal/terms") return `/${locale}/terms${tail}`;
  if (path === "/legal/privacy-policy") return `/${locale}/privacy${tail}`;
  return `${appLink(path, locale)}${tail}`;
}

function Inline({ parts, locale }: { parts: LegalInline[]; locale: Locale }) {
  return (
    <>
      {parts.map((p, i) =>
        p.t === "bold" ? (
          <strong key={i} className="font-semibold text-ink">
            {p.v}
          </strong>
        ) : p.t === "link" && p.site ? (
          <a key={i} href={siteHref(p.href, locale)} className={linkCls}>
            {p.v}
          </a>
        ) : p.t === "link" ? (
          <a key={i} href={p.href} target="_blank" rel="noopener" className={linkCls}>
            {p.v}
          </a>
        ) : (
          <span key={i}>{p.v}</span>
        ),
      )}
    </>
  );
}

/**
 * A legal document as it is in force, read from the API in the reader's language, so this page and
 * the app always show the same wording. If it can't be read, the page says so and points at the app.
 */
export async function LegalPage({ doc: key, t, locale }: { doc: "terms" | "privacy-policy"; t: Dictionary; locale: Locale }) {
  const doc = await getLegalDocument(key, locale);
  const other = key === "terms" ? { href: `/${locale}/privacy`, label: t.legal.privacy } : { href: `/${locale}/terms`, label: t.legal.terms };
  const appHref = appLink(`/legal/${key}`, locale);
  const fallbackTitle = key === "terms" ? t.legal.terms : t.legal.privacy;
  const date = (iso: string) => new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));

  if (!doc) {
    return (
      <section className="mx-auto max-w-[82rem] px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
        <p className="meta uppercase tracking-[0.1em]">{t.legal.eyebrow}</p>
        <h1 className="mt-5 max-w-[16ch] text-[clamp(2.6rem,7vw,5rem)] leading-[0.95]">{fallbackTitle}</h1>
        <div className="mt-10 max-w-[36rem] rounded-card bg-tint p-6 sm:p-8">
          <p className="text-[1.1rem] font-medium">{t.legal.unavailableTitle}</p>
          <p className="mt-1.5 text-mute">{t.legal.unavailableBody}</p>
          <a href={appHref} className="btn btn-night mt-6">
            {t.legal.open}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </section>
    );
  }

  const upcoming = doc.history.find((h) => h.status === "UPCOMING");

  return (
    <article className="mx-auto max-w-[82rem] px-5 pb-24 pt-28 sm:px-8 sm:pb-32 sm:pt-36">
      <header>
        <p className="hero-rise meta uppercase tracking-[0.1em]">{t.legal.eyebrow}</p>
        <h1 className="hero-rise mt-5 max-w-[18ch] text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95]" style={{ ["--d" as string]: "60ms" }}>
          {doc.title}
        </h1>
        <p className="hero-rise mt-6 max-w-[40rem] text-[1.08rem] leading-relaxed text-mute sm:text-[1.15rem]" style={{ ["--d" as string]: "120ms" }}>
          {doc.summary}
        </p>
        <p className="hero-rise meta mt-6 flex flex-wrap gap-x-5 gap-y-1" style={{ ["--d" as string]: "180ms" }}>
          <span>{fill(t.legal.inForce, { date: date(doc.effective_at) })}</span>
          <span>{fill(t.legal.version, { version: doc.version })}</span>
          <span>{fill(t.legal.minutes, { count: readingMinutes(doc.sections) })}</span>
        </p>
        {upcoming && (
          <p className="mt-8 max-w-[40rem] rounded-card border border-line bg-surface px-5 py-4 text-[0.98rem]">
            <span className="font-medium">{fill(t.legal.upcoming, { date: date(upcoming.effective_at) })}</span> <span className="text-mute">{upcoming.change_summary}</span>{" "}
            <a href={appHref} className={linkCls}>
              {t.legal.versions}
            </a>
          </p>
        )}
      </header>

      <div className="mt-14 grid gap-x-16 gap-y-10 border-t-2 border-ink pt-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <nav aria-label={t.legal.contents} className="lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:self-start lg:overflow-y-auto lg:pr-2" data-lenis-prevent>
          <details className="group lg:hidden">
            <summary className="flex min-h-11 cursor-pointer items-center justify-between rounded-ctl bg-tint px-4 text-[0.95rem] font-medium">
              {t.legal.contents}
              <span className="meta">{doc.sections.length}</span>
            </summary>
            <Toc sections={doc.sections} />
          </details>
          <div className="hidden lg:block">
            <p className="meta uppercase tracking-[0.08em]">{t.legal.contents}</p>
            <Toc sections={doc.sections} />
          </div>
        </nav>

        <div className="min-w-0 max-w-[44rem]">
          {doc.sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className={i ? "mt-12 border-t border-line pt-10" : ""}>
              <h2 id={`${s.id}-title`} className="text-[1.9rem] leading-[1.05] sm:text-[2.2rem]">
                <span className="meta mr-3 align-middle text-brand-ink">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <div className="mt-5 space-y-4 text-[1.02rem] leading-[1.7] text-ink/85">
                {parseLegalBody(s.body).map((b, bi) =>
                  b.t === "p" ? (
                    <p key={bi}>
                      <Inline parts={b.parts} locale={locale} />
                    </p>
                  ) : (
                    <ul key={bi} className="space-y-2.5 pl-1">
                      {b.items.map((item, ii) => (
                        <li key={ii} className="relative pl-5 before:absolute before:left-0 before:top-[0.75em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-brand">
                          <Inline parts={item} locale={locale} />
                        </li>
                      ))}
                    </ul>
                  ),
                )}
              </div>
            </section>
          ))}

          <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t-2 border-ink pt-6">
            <span className="meta uppercase tracking-[0.08em]">{t.legal.alsoRead}</span>
            <Link href={other.href} className="btn btn-soft">
              {other.label}
              <ArrowRight className="arrow h-4 w-4" aria-hidden />
            </Link>
            <a href={appHref} className="link-draw text-[0.95rem] font-medium text-mute hover:text-ink">
              {t.legal.versions}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function Toc({ sections }: { sections: { id: string; title: string }[] }) {
  return (
    <ol className="mt-3 space-y-0.5">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className="flex gap-3 rounded-ctl px-2 py-2 text-[0.93rem] leading-snug text-mute transition-colors hover:bg-tint hover:text-ink">
            <span className="meta pt-px">{String(i + 1).padStart(2, "0")}</span>
            <span>{plainTitle(s.title)}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
