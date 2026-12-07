import { LOGO_LYK, LOGO_ORANGE, LOGO_PASS, LOGO_TICKET, LOGO_VIEWBOX } from "@/lib/logo-paths";

type Props = { className?: string; tone?: "ink" | "paper" };

/**
 * The Lykpass wordmark: "LYK" and the ticket outline take the current text colour
 * (ink on light surfaces, white on dark), "PASS" stays brand orange.
 */
export function Logo({ className = "", tone = "ink" }: Props) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <svg
        viewBox={LOGO_VIEWBOX}
        role="img"
        aria-label="Lykpass"
        className={`h-10 w-auto ${tone === "paper" ? "text-white" : "text-ink"}`}
      >
        {LOGO_LYK.map((d) => (
          <path key={d.slice(0, 16)} d={d} fill="currentColor" />
        ))}
        {LOGO_PASS.map((d) => (
          <path key={d.slice(0, 16)} d={d} fill={LOGO_ORANGE} />
        ))}
        <path d={LOGO_TICKET} fill="currentColor" />
      </svg>
    </span>
  );
}
