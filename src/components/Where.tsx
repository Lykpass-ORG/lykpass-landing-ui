import Image from "next/image";
import { SectionHead } from "./SectionHead";
import type { Dictionary } from "@/i18n/dictionaries";
import { flagUrl, type Locale } from "@/i18n/config";
import { getCountries, type Country } from "@/lib/api";
import { fill } from "@/lib/text";

function Row({ countries, hidden, reverse }: { countries: (Country & { label: string })[]; hidden?: boolean; reverse?: boolean }) {
  return (
    <ul aria-hidden={hidden} className="flex shrink-0 gap-3 pr-3" style={reverse ? { direction: "ltr" } : undefined}>
      {countries.map((c) => (
        <li key={c.code} className="flex shrink-0 items-center gap-2.5 rounded-ctl border border-line bg-surface py-2 pl-2.5 pr-3.5">
          <span className="relative block h-5 w-5 shrink-0 overflow-hidden rounded-full ring-1 ring-line">
            <Image src={flagUrl(c.code.toLowerCase(), 40)} alt="" fill sizes="20px" unoptimized loading="lazy" className="object-cover" />
          </span>
          <span className="whitespace-nowrap text-[0.95rem] font-medium">{c.label}</span>
          <span className="meta">{c.currency}</span>
        </li>
      ))}
    </ul>
  );
}

/** The countries Lykpass is open in, read from the API so the list is never out of date. */
export async function Where({ t, locale }: { t: Dictionary; locale: Locale }) {
  const list = await getCountries();
  const names = new Intl.DisplayNames([locale], { type: "region" });
  const countries = (list ?? [])
    .map((c) => ({ ...c, label: names.of(c.code) ?? c.name }))
    .sort((a, b) => a.label.localeCompare(b.label, locale));
  const payouts = countries.filter((c) => c.payout_provider).length;
  const half = Math.ceil(countries.length / 2);

  return (
    <section aria-labelledby="where-title" className="overflow-hidden bg-tint py-20 sm:py-28">
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <SectionHead eyebrow={t.where.eyebrow} title={countries.length ? fill(t.where.title, { count: countries.length }) : t.where.titleFallback} id="where-title">
          <p className="mt-6 max-w-[38rem] text-[1.08rem] leading-relaxed text-mute sm:text-[1.15rem]" data-reveal>
            {t.where.body}
            {payouts > 0 && <> {fill(t.where.payouts, { count: payouts })}</>}
          </p>
        </SectionHead>
      </div>
      {countries.length > 0 && (
        <div className="mt-12 space-y-3 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" data-reveal>
          {[countries.slice(0, half), countries.slice(half)].map((row, i) => (
            <div key={i} className="marquee-wrap flex overflow-hidden">
              <div className="marquee flex w-max" style={{ ["--marquee-time" as string]: `${70 + i * 14}s`, animationDirection: i ? "reverse" : "normal" }}>
                <Row countries={row} />
                <Row countries={row} hidden />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
