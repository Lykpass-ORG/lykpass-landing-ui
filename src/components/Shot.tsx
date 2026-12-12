import Image from "next/image";
import { shotSize, shotSrc, type ShotName } from "@/lib/shots";

type Props = {
  name: ShotName;
  locale: string;
  alt: string;
  /** How wide the picture is drawn, for the browser to pick a file size. */
  sizes: string;
  /** Above the fold: fetch it straight away. */
  eager?: boolean;
  className?: string;
};

/**
 * One product screenshot in the page's language. Both themes are in the markup and CSS shows the one
 * that matches (see .shot-light / .shot-dark); the hidden one is lazy, so it is never downloaded.
 */
export function Shot({ name, locale, alt, sizes, eager = false, className = "" }: Props) {
  const { width, height } = shotSize(name);
  const shared = { width, height, sizes, quality: 90 } as const;
  return (
    <>
      <Image
        {...shared}
        alt={alt}
        src={shotSrc(name, "light", locale)}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className={`shot-light h-auto w-full ${className}`}
      />
      <Image
        {...shared}
        alt={alt}
        src={shotSrc(name, "dark", locale)}
        loading="lazy"
        className={`shot-dark h-auto w-full ${className}`}
      />
    </>
  );
}
