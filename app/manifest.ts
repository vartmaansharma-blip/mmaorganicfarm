import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "M'ma Organic Farm",
    short_name: "M'ma Farm",
    description:
      "Fresh farm milk, paneer, and ghee delivered to homes in Jamshedpur from M'ma Organic Farm.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf6ed",
    theme_color: "#29473c",
    icons: [
      {
        src: "/favicon.png",
        sizes: "64x64",
        type: "image/png",
      },
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
