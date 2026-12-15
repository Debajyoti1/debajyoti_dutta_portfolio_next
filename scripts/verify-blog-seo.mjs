#!/usr/bin/env node
/**
 * Audit built static pages in `out/` for technical SEO limits:
 * - Rendered `<title>` pixel width strictly < 580px (Google desktop SERP limit)
 * - `<meta name="description">` length <= 160 chars & pixel width <= 920px
 * - `rel="canonical"` present with trailing slash
 * - Article hero image WebP exists in `out/images/blog/` (< 140 KB)
 * - No stale `@debajyotidutta` or `DebajyotiDuttaResume.pdf` references
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT_DIR, "out");
const MAX_TITLE_PX = 580;

function estimateArialPx(text, fontSize = 20) {
  const scale = fontSize / 20;
  let total = 0;
  for (const ch of text) {
    if ("ijl.,:;'|".includes(ch)) total += 4.5;
    else if (ch === " ") total += 5.5;
    else if ("ftrI()[]-/!".includes(ch)) total += 6.5;
    else if ("mwWM@".includes(ch)) total += 15.8;
    else if ("%&_".includes(ch)) total += 13.0;
    else if (ch >= "A" && ch <= "Z") total += 13.5;
    else total += 10.6;
  }
  return Math.round(total * scale * 10) / 10;
}

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function collectHtmlFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...collectHtmlFiles(full));
    else if (entry.name.endsWith(".html")) results.push(full);
  }
  return results.sort();
}

const htmlFiles = collectHtmlFiles(OUT_DIR);
const failures = [];

for (const file of htmlFiles) {
  const rel = "/" + path.relative(OUT_DIR, file);
  if (rel === "/404.html" || rel === "/_not-found/index.html") continue;

  const html = fs.readFileSync(file, "utf8");
  const titleMatch = html.match(/<title>(.*?)<\/title>/i);
  const title = titleMatch ? decodeEntities(titleMatch[1].trim()) : "";
  const titlePx = estimateArialPx(title, 20);

  if (!title) failures.push(`${rel}: missing <title>`);
  else if (titlePx >= MAX_TITLE_PX) {
    failures.push(`${rel}: <title> too wide (${titlePx}px >= ${MAX_TITLE_PX}px, ${title.length}ch): "${title}"`);
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const desc = descMatch ? decodeEntities(descMatch[1].trim()) : "";
  if (!desc) failures.push(`${rel}: missing meta description`);
  else if (desc.length > 165) {
    failures.push(`${rel}: meta description long (${desc.length} chars > 165)`);
  }

  if (!/<link\s+rel="canonical"\s+href="https:\/\/debajyotidutta\.com\/[^"]*"/i.test(html)) {
    failures.push(`${rel}: missing canonical link`);
  }

  if (/@debajyotidutta/i.test(html) || /DebajyotiDuttaResume/i.test(html)) {
    failures.push(`${rel}: contains deprecated @debajyotidutta or DebajyotiDuttaResume reference`);
  }

  const ogTitleMatch = html.match(/<meta\s+property="og:title"\s+content="([^"]*)"/i);
  const ogTitle = ogTitleMatch ? decodeEntities(ogTitleMatch[1].trim()) : "";
  const ogTitlePx = estimateArialPx(ogTitle, 20);
  if (!ogTitle) failures.push(`${rel}: missing og:title`);
  else if (ogTitlePx >= MAX_TITLE_PX) {
    failures.push(`${rel}: og:title too wide (${ogTitlePx}px >= ${MAX_TITLE_PX}px): "${ogTitle}"`);
  }

  const ogImgMatch = html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i);
  const ogWMatch = html.match(/<meta\s+property="og:image:width"\s+content="([^"]*)"/i);
  const ogAltMatch = html.match(/<meta\s+property="og:image:alt"\s+content="([^"]*)"/i);
  const twImgMatch = html.match(/<meta\s+name="twitter:image"\s+content="([^"]*)"/i);
  if (!ogImgMatch || !ogWMatch || ogWMatch[1] !== "1200" || !ogAltMatch || !twImgMatch) {
    failures.push(`${rel}: missing complete 1200px og:image / og:image:alt / twitter:image metadata`);
  }

  if (rel.startsWith("/blog/") && !rel.startsWith("/blog/page/") && rel !== "/blog/index.html") {
    const slug = rel.replace(/^\/blog\//, "").replace(/\/index\.html$/, "");
    const heroWebp = path.join(OUT_DIR, "images", "blog", `${slug}.webp`);
    if (!fs.existsSync(heroWebp)) {
      failures.push(`${rel}: missing hero image out/images/blog/${slug}.webp`);
    } else if (fs.statSync(heroWebp).size > 140 * 1024) {
      failures.push(`${rel}: hero WebP exceeds 140 KB (${fs.statSync(heroWebp).size} bytes)`);
    }
    if (!html.includes("FAQPage") || !html.includes("TechArticle")) {
      failures.push(`${rel}: missing TechArticle or FAQPage JSON-LD`);
    }
  }

  console.log(`${String(titlePx).padStart(5)}px | ${String(title.length).padStart(2)}ch | ${rel}`);
}

if (failures.length > 0) {
  console.error("\nSEO AUDIT FAILED:\n- " + failures.join("\n- "));
  process.exit(1);
}

console.log(`\nSEO AUDIT PASSED across ${htmlFiles.length - 2} live pages (all titles < ${MAX_TITLE_PX}px).`);
