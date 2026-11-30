import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Apurvaansh Sharma",
    short_name: "Apurvaansh",
    description: "Portfolio of Apurvaansh Sharma, cybersecurity undergraduate.",
    start_url: "/",
    display: "browser",
    background_color: "#0f0f12",
    theme_color: "#0f0f12",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
