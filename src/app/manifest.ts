import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: "Event tickets, sold simply.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f3ec",
    theme_color: "#0e2622",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/brand/lykpass-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
