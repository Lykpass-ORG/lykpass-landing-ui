"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Boris } from "./Boris";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useI18n } from "@/i18n/I18nProvider";
import { appLink } from "@/lib/site";

export function Nav() {
  const { t, locale } = useI18n();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // The menu is open on the page it was opened on: following a link closes it, with no effect to run.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (value: boolean) => setOpenOn(value ? pathname : null);

  const links = [
    { href: `/${locale}/attendees`, label: t.nav.attendees },
    { href: `/${locale}/organizers`, label: t.nav.organizers },
    { href: `/${locale}/boris`, label: t.nav.boris, boris: true },
    { href: `/${locale}/help`, label: t.nav.help },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("lenis-stopped", open);
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
        scrolled || open ? "border-line bg-paper/90 backdrop-blur-md" : "border-transparent bg-paper/0"
      }`}
    >
      <nav aria-label={t.nav.main} className="mx-auto flex h-16 max-w-[82rem] items-center justify-between gap-3 px-4 sm:px-8">
        <div className="flex min-w-0 items-center gap-8">
          <Link href={`/${locale}`} aria-label={t.nav.home} className="shrink-0 rounded-ctl">
            <Logo />
          </Link>
          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-1.5 whitespace-nowrap rounded-ctl px-3 py-2 text-[0.95rem] font-medium transition-colors duration-150 hover:bg-tint hover:text-ink ${
                      active ? "text-ink underline decoration-brand decoration-2 underline-offset-[10px]" : "text-mute"
                    }`}
                  >
                    {l.boris && <Boris size={20} />}
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1">
          <LanguageSwitcher />
          <ThemeToggle />
          <a href={appLink("/auth/login", locale)} className="btn hidden text-ink hover:bg-tint md:inline-flex">
            {t.nav.signIn}
          </a>
          <a href={appLink("/events", locale)} className="btn btn-brand ml-1 hidden sm:inline-flex">
            {t.nav.findEvents}
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-ctl text-ink transition-colors hover:bg-tint lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-paper px-4 pb-6 pt-2 shadow-lift transition-[opacity,transform,visibility] duration-300 ease-[var(--ease-out-expo)] sm:px-8 lg:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <ul>
          {links.map((l) => (
            <li key={l.href} className="border-b border-line">
              <Link href={l.href} className="flex items-center gap-3 py-4 font-[family-name:var(--font-display)] text-3xl font-semibold">
                {l.label}
                {l.boris && <Boris size={30} delay={1.5} />}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a href={appLink("/events", locale)} className="btn btn-brand btn-lg">
            {t.nav.findEvents}
          </a>
          <a href={appLink("/auth/login", locale)} className="btn btn-outline btn-lg">
            {t.nav.signIn}
          </a>
        </div>
      </div>
    </header>
  );
}
