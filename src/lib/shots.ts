/*
 * Product screenshots (public/shots), taken from the real app filled with sample data by
 * `npm run screenshots`. Every screen exists in light and dark and in each language:
 * <name>-<theme>-<lang>.webp. Names starting with "m-" are phone screens, "d-" desktop ones.
 */
export type ShotName =
  | "m-discover" | "m-event" | "m-checkout" | "m-ticket"
  | "d-discover" | "d-event" | "d-dashboard" | "d-create" | "d-attendees"
  | "d-coupons" | "d-payouts" | "d-marketing" | "d-team";

export const shotSize = (name: ShotName) => (name.startsWith("m-") ? { width: 780, height: 1688 } : { width: 2160, height: 1350 });
export const shotSrc = (name: ShotName, theme: "light" | "dark", locale: string) => `/shots/${name}-${theme}-${locale}.webp`;
