import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Boris } from "./Boris";

/** One line from Boris between two parts of a page, with the way to its own page. */
export function BorisNote({ title, body, more, locale, delay = 0 }: { title: string; body: string; more: string; locale: string; delay?: number }) {
  return (
    <aside className="mx-auto max-w-[82rem] px-5 pt-14 sm:px-8 sm:pt-20">
      <div className="flex flex-col items-start gap-6 rounded-panel bg-tint p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10" data-reveal>
        <div className="flex items-center gap-5">
          <Boris size={64} className="shrink-0" delay={delay} />
          <div>
            <h2 className="text-[2rem] leading-none sm:text-[2.4rem]">{title}</h2>
            <p className="mt-2 max-w-[36rem] text-mute">{body}</p>
          </div>
        </div>
        <Link href={`/${locale}/boris`} className="btn btn-night btn-lg btn-block-sm shrink-0">
          {more}
          <ArrowRight className="arrow h-4 w-4" aria-hidden />
        </Link>
      </div>
    </aside>
  );
}
