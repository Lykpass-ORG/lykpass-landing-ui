"use client";

import Link from "next/link";
import { Logo } from "./Logo";
import { useI18n } from "@/i18n/I18nProvider";
import { appLink } from "@/lib/site";

export function Footer() {
  const { t, locale } = useI18n();
  const cols: { title: string; links: { label: string; href: string; app?: boolean }[] }[] = [
    {
      title: t.footer.site,
      links: [
        { label: t.nav.attendees, href: `/${locale}/attendees` },
        { label: t.nav.organizers, href: `/${locale}/organizers` },
        { label: t.nav.boris, href: `/${locale}/boris` },
        { label: t.nav.help, href: `/${locale}/help` },
      ],
    },
    {
      title: t.footer.app,
      links: [
        { label: t.common.findEvents, href: appLink("/events", locale), app: true },
        { label: t.footer.myTickets, href: appLink("/tickets", locale), app: true },
        { label: t.footer.createEvent, href: appLink("/organizer", locale), app: true },
        { label: t.nav.signIn, href: appLink("/auth/login", locale), app: true },
      ],
    },
    {
      title: t.footer.legal,
      links: [
        { label: t.legal.terms, href: `/${locale}/terms` },
        { label: t.legal.privacy, href: `/${locale}/privacy` },
      ],
    },
  ];
  const linkCls = "link-draw text-[0.95rem] text-mute transition-colors hover:text-ink";

  return (
    <footer className="bg-paper">
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t-2 border-ink py-12 sm:py-16 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Link href={`/${locale}`} aria-label={t.nav.home} className="inline-block rounded-ctl">
              <Logo />
            </Link>
            <p className="mt-4 max-w-[22rem] font-[family-name:var(--font-display)] text-2xl font-medium leading-tight text-ink">{t.footer.tagline}</p>
          </div>
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="meta uppercase tracking-[0.08em]">{c.title}</h2>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.href}>
                    {l.app ? (
                      <a href={l.href} className={linkCls}>
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className={linkCls}>
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="perf-x flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta">© 2026 Lykpass. {t.footer.rights}</p>
          <p className="meta">{t.where.languages}</p>
        </div>
      </div>
    </footer>
  );
}
