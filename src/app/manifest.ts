import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Debajyoti Dutta — Senior Full Stack Developer",
    short_name: "Debajyoti Dutta",
    description:
      "Senior Full Stack Developer & Cloud Engineer portfolio showcasing enterprise case studies, live MERN/Python/Rust apps, experience, and verified credentials.",
    start_url: "/",
    display: "standalone",
    background_color: "#0D0C12",
    theme_color: "#8338EC",
    icons: [
      {
        src: "/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
