# Blog Authoring, Hero Image & SEO Playbook (`debajyotidutta.com`)

Follow this checklist whenever creating a new engineering article for **Debajyoti Dutta** (`debajyotidutta.com`) so every post launches with maximum technical depth, logo-branded artwork, internal link equity, structured JSON-LD, and zero SEO regressions.

---

## 1. Pre-Flight Keyword & Cannibalization Check
Before choosing a slug or title:
1. List all existing posts in `src/content/blog/*.json` and check their `slug`, `title`, `seoTitle`, and `keywords`.
2. Ensure the new post targets a **distinct search intent** rather than duplicating an existing post's primary keyword cluster.
3. Choose a clean, lowercase, hyphenated slug (`src/content/blog/<slug>.json`) matching the core keyword phrase without dates or stop-word bloat.
4. Keep identity consistent everywhere:
   - Use **`Debajyoti Dutta`** and **`https://debajyotidutta.com/`**.
   - **Never** include `@debajyotidutta` or reference deprecated `DebajyotiDuttaResume.pdf` (only use `/docs/DebajyotiDutta_MERN_React_Node.pdf` if linking a resume).

---

## 2. Author the Blog JSON (`src/content/blog/<slug>.json`)
Conform strictly to `BlogPost` in `src/types/blog.ts`:

```json
{
  "slug": "your-keyword-focused-slug",
  "category": "Node.js",
  "accentColor": "#3A86FF",
  "featured": true,
  "title": "Full Article H1 Title",
  "seoTitle": "Concise SERP Title Under ~60 Chars",
  "excerpt": "Compelling 1–2 sentence card summary (140–220 chars).",
  "seoDescription": "Crisp meta description under ~158 chars with primary & secondary keywords.",
  "publishedAt": "YYYY-MM-DD",
  "updatedAt": "YYYY-MM-DD",
  "readingTimeMinutes": 15,
  "keywords": [
    "primary target keyword",
    "secondary architectural keyword",
    "stack or comparison keyword",
    "long-tail production phrase",
    "benchmark or best-practices keyword"
  ],
  "image": "/images/blog/your-keyword-focused-slug.webp",
  "imageAlt": "Descriptive alt naming visible tech logos & topic — credit debajyotidutta.com",
  "takeaways": [
    "4 scannable key engineering takeaways (feeds SpeakableSpecification JSON-LD)"
  ],
  "sections": [
    {
      "id": "kebab-case-anchor",
      "heading": "Clear H2 Section Heading",
      "paragraphs": [
        "Deep technical explanation grounded in production architecture, root causes, and trade-offs."
      ],
      "bullets": ["Concrete actionable practices or checklist points"],
      "code": {
        "language": "ts",
        "caption": "Short descriptive caption for the snippet",
        "snippet": "Production-quality code example or architectural table"
      }
    }
  ],
  "faqs": [
    {
      "question": "Real developer question matching search queries?",
      "answer": "Direct, accurate, authoritative answer (rendered as FAQPage JSON-LD)."
    }
  ],
  "relatedPage": {
    "label": "Relevant Portfolio CTA",
    "href": "/projects/"
  }
}
```

### Content & SEO Quality Targets
- **Accent colors** (Coolors Obsidian Spectrum): `#FFBE0B` (amber), `#FB5607` (orange), `#FF006E` (magenta), `#8338EC` (violet), `#B689FA` (light violet), `#3A86FF` (azure).
- **Word depth**: Aim for **1,200–2,200+ prose words** across **6–12 sections** plus copy-ready production code blocks (`ts`, `nginx`, `dockerfile`, `yaml`, `bash`, `rust`, `python`, `text`) and comparison tables.
- **FAQs**: Include **4–6 specific Q&As** — these automatically populate `FAQPage` JSON-LD on `/blog/<slug>/`.
- **Category clusters**: If introducing a **new** `category`, register its related categories inside `CLUSTER_AFFINITY` in `src/lib/blogs.ts`.

---

## 3. Generate the Technology-Branded `1200×630` WebP Hero Image
Every blog post must have a dedicated `1200×630` raster WebP saved at:
`public/images/blog/<slug>.webp` (size target `< 100 KB`, matching `BlogPost.image` & `TechArticle.image` `1200×630` OpenGraph / Google Discover specs).

1. **Optional 3D Dark Backdrop**: Generate a 16:9 dark obsidian (`#0D0C12`) architectural background illustration with **zero baked-in text/letters/watermarks** via the `image-generator` subagent (saved as `.jpg`/`.png` in scratch/artifacts). If image generation hits quota, `scripts/generate-blog-hero.mjs` automatically renders a matching dark gradient grid backdrop.
2. **Composite Official Brand Logos + `debajyotidutta.com` Credit**:
   Create a temporary config JSON in conversation `scratch/` (not committed to the repo) selecting one of three layouts supported by `scripts/generate-blog-hero.mjs`:
   - **`hub`**: One main tech logo center + up to 4 satellite stack logos (`Node.js` + `Redis`, `PostgreSQL`, `Fastify`, `Nginx`).
   - **`compare`**: Side-by-side `VS` / `->` comparison (`Python` vs `Node.js`, `Nginx` vs `Apache`, `Chrome` vs `Ladybird`).
   - **`trio`**: Three connected pipeline medallions (`Node.js` → `Express` → `Docker`, or `Rust` → `C++` → `Linux Kernel`).
   Use exact icon export names from `react-icons/si` (`SiNodedotjs`, `SiExpress`, `SiDocker`, `SiNginx`, `SiApache`, `SiPython`, `SiRust`, `SiLinux`, `SiCplusplus`, `SiReact`, `SiNextdotjs`, `SiRedux`, `SiTypescript`, `SiPostgresql`, `SiMongodb`, `SiRedis`, `SiFastify`, `SiGooglechrome`, etc.).
3. **Run the generator**:
   ```bash
   node scripts/generate-blog-hero.mjs --config /path/to/scratch/hero-config.json
   ```
   This outputs `public/images/blog/<slug>.webp` at exact `1200×630` with the top accent spectrum, category pill, official tech logos, clean headline banner, **`Written by Debajyoti Dutta`**, and **`debajyotidutta.com`** credit badge.
4. **Visually inspect** the generated `.webp` file before building to confirm crisp alignment, zero text collisions, and readable `debajyotidutta.com` branding.

---

## 4. Update Internal Links, `llms.txt` & GitHub Profile
What updates **automatically** on build vs what must be synced manually:

### Automatically Updated on `npm run build`
- `out/blog/<slug>/index.html` (`<title>`, `<meta description>`, `rel="canonical"`, OpenGraph/Twitter `1200×630` WebP, `TechArticle` + `FAQPage` + `BreadcrumbList` JSON-LD, rendered `<figure>` hero image with `fetchPriority="high"`)
- `out/sitemap.xml` (includes `/blog/<slug>/`, `<image:image>`, and any new `/blog/page/<N>/` page when total posts cross multiples of `BLOG_PAGE_SIZE = 12`)
- `out/feed.xml` (RSS 2.0 + `<media:content>` hero image)
- `out/blog/search-index.json` (client-side blog filter/search index)
- `out/blog/` archive & pagination pages (`/blog/page/1/`, `/blog/page/2/`, etc.)

### Manual Sync Checklist
1. **`public/llms.txt`**: Add the new article under `## Featured Engineering Articles`.
2. **Relevant Subpage `RelatedGuides`**: Add the new slug to the most topically aligned page (`src/app/about/page.tsx`, `src/app/impact/page.tsx`, `src/app/projects/page.tsx`, `src/app/experience/page.tsx`, `src/app/links/page.tsx`, or `src/app/contact/page.tsx`) and optionally `src/components/Layout/SiteFooter.tsx` for sitewide internal link equity.
3. **GitHub Profile Repository (`Debajyoti1/Debajyoti1`)**:
   - Update `README.md` (`Engineering_Blog-<total>_Deep_Dives` Shields.io badge + article link in the appropriate topic row).
   - Verify the updated Shields.io badge URL returns `HTTP 200`, then commit and push to `origin main`.

---

## 5. Build & Verification Before Deploy
Run from `/Users/debajyotidutta/Github/personal/debajyoti_dutta_portfolio_next`:

```bash
npx tsc --noEmit && npm run build
```

Verify in `out/`:
1. `out/images/blog/<slug>.webp` exists and is `< 100 KB`.
2. `out/sitemap.xml` contains both `/blog/<slug>/` and `/images/blog/<slug>.webp`.
3. `out/feed.xml`, `out/blog/search-index.json`, and `out/llms.txt` contain the new slug.
4. Rendered `out/blog/<slug>/index.html` contains `<title>`, `rel="canonical"`, `og:image` (`width="1200"`), `TechArticle`, `FAQPage`, `<figure>` hero image, and zero `@debajyotidutta` or deprecated `DebajyotiDuttaResume.pdf` references.
5. After deploying `out/` to `https://debajyotidutta.com/`, request indexing for the new URL in Google Search Console (and optionally cross-post an excerpt on Dev.to / Hashnode / Medium with `rel="canonical"` pointing to `https://debajyotidutta.com/blog/<slug>/`).
