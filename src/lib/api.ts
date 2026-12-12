import "server-only";
import { cacheLife } from "next/cache";
import type { Locale } from "@/i18n/config";

/*
 * What this site reads from the Lykpass API (lykpass-api): the legal documents, the help center and
 * the countries Lykpass is open in. They have one home, the API, so nothing here can drift from what
 * the app shows. Every answer is cached for hours; a failure is remembered for minutes only, and each
 * page has something to show without it.
 */

const base = (process.env.NEXT_PUBLIC_API_URL ?? process.env.LYKPASS_API_URL ?? "").trim().replace(/\/$/, "");

export interface LegalVersionRef { version: string; effective_at: string; status: "CURRENT" | "UPCOMING" | "ARCHIVED"; change_summary: string }
export interface LegalSection { id: string; title: string; body: string }
export interface LegalDocument {
  key: string; title: string; summary: string; version: string; effective_at: string
  locale: string; sections: LegalSection[]; history: LegalVersionRef[]
}
export interface HelpTopic { key: string; label: string; blurb: string }
export interface HelpArticle { key: string; topic: string; question: string; answer: string }
export interface HelpCenter { topics: HelpTopic[]; articles: HelpArticle[] }
export interface Country { code: string; name: string; continent: string; currency: string; payout_provider?: string | null }

async function read<T>(path: string): Promise<T | null> {
  if (!base) return null;
  try {
    const res = await fetch(`${base}${path}`, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const json = (await res.json()) as { status?: string; data?: T };
    return json.status === "success" && json.data ? json.data : null;
  } catch {
    return null;
  }
}

/** A legal document as it is in force now, in the reader's language. Null when it can't be read. */
export async function getLegalDocument(key: "terms" | "privacy-policy", lang: Locale): Promise<LegalDocument | null> {
  "use cache";
  const doc = await read<LegalDocument>(`/legal/${key}?lang=${lang}`);
  if (doc) cacheLife("hours");
  else cacheLife("minutes");
  return doc;
}

export async function getHelpCenter(lang: Locale): Promise<HelpCenter | null> {
  "use cache";
  const help = await read<HelpCenter>(`/help?lang=${lang}`);
  const ok = !!help?.articles?.length;
  if (ok) cacheLife("hours");
  else cacheLife("minutes");
  return ok ? { topics: help.topics, articles: help.articles } : null;
}

/** The countries Lykpass is open in. */
export async function getCountries(): Promise<Country[] | null> {
  "use cache";
  const list = await read<Country[]>("/countries?lang=en");
  const ok = Array.isArray(list) && list.length > 0;
  if (ok) cacheLife("hours");
  else cacheLife("minutes");
  return ok ? list.map(({ code, name, continent, currency, payout_provider }) => ({ code, name, continent, currency, payout_provider })) : null;
}
