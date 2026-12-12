"use client";

import Link from "next/link";
import { Boris } from "@/components/Boris";
import { useI18n } from "@/i18n/I18nProvider";

export default function NotFound() {
  const { t, locale } = useI18n();
  return (
    <section className="grid min-h-[100svh] place-items-center px-5 pb-16 pt-28 text-center">
      <div>
        <Boris size={88} grounded className="mx-auto" />
        <p className="meta mt-8">404</p>
        <h1 className="mx-auto mt-3 max-w-[14ch] text-[clamp(2.6rem,8vw,5rem)] leading-[0.95]">{t.notFound.title}</h1>
        <p className="mt-4 text-[1.05rem] text-mute">{t.notFound.body}</p>
        <Link href={`/${locale}`} className="btn btn-brand btn-lg mt-8">
          {t.notFound.cta}
        </Link>
      </div>
    </section>
  );
}
