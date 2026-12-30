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
      { src: "/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png?v=2", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png?v=2", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}