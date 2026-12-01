import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/",
          "/docs/DebajyotiDuttaResume.pdf"],
      }
    ],
    sitemap: "https://debajyotidutta.com/sitemap.xml",
    host: "https://debajyotidutta.com",
  };
}
