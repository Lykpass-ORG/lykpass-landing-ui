import { notFound } from "next/navigation";

// There is nothing to prefetch here: the page only ever answers "not found".
export const instant = false;

/**
 * Any address under a language that no page answers. Without this, Next shows its own bare 404
 * instead of ours (not-found.tsx only runs when a page inside [lang] asks for it).
 */
export default function Unknown() {
  notFound();
}
