import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BK Trading Co",
    short_name: "BK Trading Co",
    description:
      "BK Trading Co is a large die casting machinery trading company based in Karnal, Haryana.",
    start_url: "/",
    display: "standalone",
    background_color: "#f3f6ff",
    theme_color: "#1f3a8a",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
