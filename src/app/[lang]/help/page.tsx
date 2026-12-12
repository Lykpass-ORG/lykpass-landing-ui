import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { HelpCenter } from "@/components/HelpCenter";
import { FaqJsonLd, FaqList } from "@/components/Faq";
import { Boris } from "@/components/Boris";
import { RevealObserver } from "@/components/SmoothScroll";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getHelpCenter } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";
import { appLink, site } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/help">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const m = getDictionary(lang).pagesMeta.help;
  return pageMetadata(lang, "/help", m.title, m.description);
}

export default async function Help({ params }: PageProps<"/[lang]/help">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  // The help center has one home, the API. Without it, the short list from the home page stands in.
  const help = await getHelpCenter(lang);
  const forSearchEngines = help ? help.articles.map((a) => ({ q: a.question, a: a.answer })) : t.faq.items;

  return (
    <>
      <FaqJsonLd items={forSearchEngines} lang={lang} />
      <PageHero eyebrow={t.help.eyebrow} title={t.help.title} sub={t.help.sub} />

      <section className="mx-auto max-w-[82rem] px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="border-t-2 border-ink pt-8">
          {help ? (
            <HelpCenter topics={help.topics} articles={help.articles} strings={{ search: t.help.search, all: t.help.all, empty: t.help.empty }} />
          ) : (
            <div className="max-w-[48rem]">
              <FaqList items={t.faq.items} />
            </div>
          )}
        </div>

        <div className="mt-20 flex flex-col items-start gap-6 rounded-panel bg-tint p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10" data-reveal>
          <div className="flex items-center gap-5">
            <Boris size={64} className="shrink-0" />
            <div>
              <h2 className="text-[2rem] leading-none sm:text-[2.4rem]">{t.help.contactTitle}</h2>
              <p className="mt-2 text-mute">
                {t.help.contactBody}{" "}
                <a href={`mailto:${site.supportEmail}`} className="font-medium text-ink underline decoration-ink/30 underline-offset-[3px] hover:decoration-brand">
                  {site.supportEmail}
                </a>
              </p>
            </div>
          </div>
          <a href={appLink("/support", lang)} className="btn btn-night btn-lg btn-block-sm shrink-0">
            {t.help.contactCta}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </section>
      <RevealObserver />
    </>
  );
}
