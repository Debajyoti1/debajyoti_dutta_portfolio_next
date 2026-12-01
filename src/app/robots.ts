import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/docs/DebajyotiDuttaResume.pdf",
      },
      {
        userAgent: ["Googlebot", "Google-Extended", "GPTBot", "ClaudeBot", "PerplexityBot"],
        allow: [
          "/",
          "/about/",
          "/impact/",
          "/projects/",
          "/experience/",
          "/links/",
          "/contact/",
          "/llms.txt",
          "/docs/DebajyotiDutta_MERN_React_Node.pdf",
        ],
        disallow: "/docs/DebajyotiDuttaResume.pdf",
      },
    ],
    sitemap: "https://debajyotidutta.com/sitemap.xml",
    host: "https://debajyotidutta.com",
  };
}
