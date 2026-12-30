import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "JUMOIM — Precision Molds & Advanced Manufacturing",
    short_name: "JUMOIM",
    description:
      "Precision injection molds, conformal cooling, stamping dies, CNC machining and metal 3D printing for industrial OEMs.",
    start_url: "/en",
    display: "standalone",
    background_color: "#0a1418",
    theme_color: "#0a1418",
    icons: [
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
    ],
  };
}