/*
 * The small markup the API's legal sections are written in (same parser as the app's):
 *
 *   paragraphs separated by a blank line · "- " starts a list item · **bold** · [text](target)
 *
 * It is parsed into plain data and rendered with React's own escaping, and only https://, mailto:
 * and same-site links become links, so a document can never inject markup.
 */
export type LegalInline =
  | { t: "text"; v: string }
  | { t: "bold"; v: string }
  | { t: "link"; v: string; href: string; site: boolean };
export type LegalBlock = { t: "p"; parts: LegalInline[] } | { t: "ul"; items: LegalInline[][] };

const INLINE = /\*\*([^*\n]+)\*\*|\[([^\]\n]+)\]\(([^)\s]+)\)/g;
const SITE = /^\/[a-z0-9\-/]*(#[a-z0-9-]+)?$|^#[a-z0-9-]+$/;
const EXTERNAL = /^(https:\/\/|mailto:)[^\s<>"']+$/;

export function parseInline(text: string): LegalInline[] {
  const out: LegalInline[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push({ t: "text", v: text.slice(last, m.index) });
    if (m[1] !== undefined) out.push({ t: "bold", v: m[1] });
    else if (SITE.test(m[3])) out.push({ t: "link", v: m[2], href: m[3], site: true });
    else if (EXTERNAL.test(m[3])) out.push({ t: "link", v: m[2], href: m[3], site: false });
    else out.push({ t: "text", v: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ t: "text", v: text.slice(last) });
  return out;
}

export function parseLegalBody(body: string): LegalBlock[] {
  return body
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk): LegalBlock => {
      const lines = chunk.split("\n");
      if (lines.every((l) => l.startsWith("- "))) return { t: "ul", items: lines.map((l) => parseInline(l.slice(2).trim())) };
      return { t: "p", parts: parseInline(lines.join(" ")) };
    });
}

/** Words in a document, for "8 min read" (about 220 words a minute). */
export const readingMinutes = (sections: { title: string; body: string }[]) =>
  Math.max(1, Math.round(sections.reduce((n, s) => n + `${s.title} ${s.body}`.split(/\s+/).length, 0) / 220));

/** Tab titles get the title without soft hyphens (set for long German headings). */
export const plainTitle = (s: string) => s.replace(/­/g, "");
