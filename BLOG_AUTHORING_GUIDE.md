# Blog Authoring, Hero Image & Top-1 SEO Playbook (`debajyotidutta.com`)

Follow this checklist whenever creating or updating an engineering article for **Debajyoti Dutta** (`debajyotidutta.com`) so every post hits maximum technical depth, passes strict SERP pixel budgets (`< 580px` title), carries technology-branded `1200×630` artwork, and maximizes Google Search + Discover ranking signals.

---

## 1. Search Intent, Keyword Selection & Non-Cannibalization
1. **Audit existing posts first**: Inspect `src/content/blog/*.json` (`slug`, `title`, `seoTitle`, `keywords`) so no two articles compete for the exact same primary search intent.
2. **Pick one primary query + 4 supporting long-tail terms**:
   - Target specific developer pain points, architecture trade-offs, benchmarks, or comparisons (e.g., *Node.js API tail latency*, *Nginx vs Apache*, *Docker multi-stage builds*).
   - Keep the URL slug short, clean, lowercase, hyphenated, and front-loaded with the main topic (`src/content/blog/<slug>.json`). Remove unnecessary filler words when possible while matching search intent.
3. **Strict Brand & Identity Hygiene**:
   - Use **`Debajyoti Dutta`** and **`https://debajyotidutta.com/`**.
   - **Never** include `@debajyotidutta` or deprecated `DebajyotiDuttaResume.pdf` anywhere in article text, alt tags, code snippets, or links (only use `/docs/DebajyotiDutta_MERN_React_Node.pdf` for resume references).

---

## 2. Hard SERP Metadata & Pixel-Budget Rules (CRITICAL)

### Page Title MUST Stay Shorter Than `580px`
In `src/app/layout.tsx`, `metadata.title.template` automatically appends `" | Debajyoti Dutta"` (`+18 chars`, ~`155–165px` in Google's 20px Arial desktop SERP font) onto every article's `seoTitle`.

- **Fail rule**: Never let the **rendered `<title>`** (`seoTitle + " | Debajyoti Dutta"`) reach or exceed **`580px`** (~60–62+ total characters—688px overflows and gets truncated by Google!).
- **Target budget**:
  - Keep **`seoTitle` <= 38–42 characters** (target **30–40 characters**).
  - Final `<title>` should stay **<= 56–59 total characters** and **< 550px** (`~460px–545px` target buffer).
  - Remember proportional characters matter: wide letters (`W`, `M`, `m`, `w`, `&`) cost ~`13–16px`, while `i`, `l`, `t`, `.`, `:` cost ~`4.5–6.5px`.
- **Front-load the keyword**: Put the primary topic/tech + benefit or number at the very start of `seoTitle` (e.g., `Docker Containerization for Full Stack`, `Cut Node.js API Latency 50%: 10 Fixes`), while keeping the full descriptive headline in the on-page **`title`** (`<h1>`).

### Meta Description & Slug Rules
- **`seoDescription`**: **135–158 characters** (`<= ~920px`). Include primary keyword + concrete metrics/outcomes + CTA curiosity hook without duplicating `title` verbatim.
- **No duplicate H1s**: Only `post.title` renders `<h1>`; every section inside `post.sections` renders `<h2>`.

---

## 3. Author High-E-E-A-T Content (`src/content/blog/<slug>.json`)
Conform strictly to `BlogPost` in `src/types/blog.ts`:

```json
{
  "slug": "your-keyword-focused-slug",
  "category": "Node.js",
  "accentColor": "#3A86FF",
  "featured": true,
  "title": "Full Comprehensive Article H1 Title",
  "seoTitle": "Short SERP Title (<= 40 Chars!)",
  "excerpt": "Compelling 1–2 sentence card summary (140–210 chars).",
  "seoDescription": "Crisp 135–158 char meta description with main keyword and measurable value.",
  "publishedAt": "YYYY-MM-DD",
  "updatedAt": "YYYY-MM-DD",
  "readingTimeMinutes": 15,
  "keywords": [
    "primary exact-match keyword",
    "secondary architecture keyword",
    "framework or comparison keyword",
    "long-tail production phrase",
    "benchmark or best-practices term"
  ],
  "image": "/images/blog/your-keyword-focused-slug.webp",
  "imageAlt": "Visible official tech logos + topic description — credit debajyotidutta.com",
  "takeaways": [
    "4 scannable key engineering takeaways (feeds SpeakableSpecification JSON-LD)"
  ],
  "sections": [
    {
      "id": "kebab-case-anchor",
      "heading": "Clear Question/Problem or Numbered H2 Heading",
      "paragraphs": [
        "Deep production-grounded explanation covering root causes, benchmarks, edge cases, and architectural trade-offs."
      ],
      "bullets": ["Actionable engineering rules, thresholds, or pitfalls to avoid"],
      "code": {
        "language": "ts",
        "caption": "Descriptive caption explaining the production pattern",
        "snippet": "Copy-ready code, SQL query, Dockerfile, Nginx config, or comparison table"
      }
    }
  ],
  "faqs": [
    {
      "question": "Exact Google People-Also-Ask style question?",
      "answer": "Concise, self-contained 2–4 sentence expert answer (emits FAQPage JSON-LD)."
    }
  ],
  "relatedPage": {
    "label": "Relevant Portfolio Case Study / Projects CTA",
    "href": "/projects/"
  }
}
```

### Content Quality Signals to Rank #1
- **Depth & Structure**: Aim for **1,300–2,200+ prose words** across **6–12 sections** (`<h2>`), with scannable paragraphs, bullet lists, production code snippets (`ts`, `nginx`, `dockerfile`, `yaml`, `bash`, `rust`, `python`, `text`), and ASCII/text comparison matrices.
- **First-Hand Experience (E-E-A-T)**: Connect technical trade-offs to real production scenarios (e.g., handling `20K–50K` concurrent users, `~50%` latency wins, container CPU/cgroup limits, `SIGTERM` draining, stampede protection, exact tool versions) rather than generic textbook summaries.
- **Zero fluff**: Every section must teach concrete production mechanics; end with **4–6 targeted FAQs** matching real "People Also Ask" developer queries (`FAQPage` schema).
- **Accent palette** (Coolors Obsidian Spectrum): `#FFBE0B`, `#FB5607`, `#FF006E`, `#8338EC`, `#B689FA`, `#3A86FF`.

---

## 4. Generate Technology-Branded `1200×630` WebP Hero Images
Every article must have a unique, fast-loading **`1200×630` WebP** hero image saved at `public/images/blog/<slug>.webp` (`< 100 KB` target) so the page qualifies for Google Discover (`>= 1200px` wide + `max-image-preview:large`), visual SERP thumbnails, and branded social sharing cards.

1. **Optional 3D Dark Backdrop**: Generate a 16:9 dark obsidian (`#0D0C12`) technical editorial backdrop with **no embedded text, letters, or watermarks** via the `image-generator` subagent. (If quota-limited, `scripts/generate-blog-hero.mjs` automatically renders a matching dark obsidian grid backdrop.)
2. **Composite Official Tech Brand Logos + `debajyotidutta.com` Credit**:
   Create a temporary config JSON in conversation `scratch/` (not committed to git) selecting one of 3 layouts in `scripts/generate-blog-hero.mjs`:
   - **`hub`**: Central primary stack logo (`SiNodedotjs`, `SiDocker`, `SiReact`, `SiNginx`, `SiNextdotjs`, `SiRedux`, `SiExpress`) flanked by 4 satellite ecosystem icons (`SiRedis`, `SiPostgresql`, `SiMongodb`, `SiTypescript`, `SiFastify`, `SiLinux`).
   - **`compare`**: Side-by-side `VS` / `->` architectural comparison (`SiPython` vs `SiNodedotjs`, `SiNginx` vs `SiApache`, `SiGooglechrome` vs Ladybird custom emblem).
   - **`trio`**: Connected 3-node pipeline (`SiNodedotjs` → `SiExpress` → `SiDocker`, or `SiRust` → `SiCplusplus` → `SiLinux`).
   Every generated WebP automatically embeds:
   - Official brand vector logos from `react-icons/si`
   - Top category pill + short centerpiece headline banner
   - Bottom-left **`Written by Debajyoti Dutta`** author pill
   - Bottom-right **`debajyotidutta.com`** credit badge
3. **Run generator**:
   ```bash
   node scripts/generate-blog-hero.mjs --config /path/to/scratch/hero-config.json
   ```
4. **Visual QA**: Open `public/images/blog/<slug>.webp` with `read_file` to verify crisp alignment, zero text overlaps, authentic tech logos, and readable `debajyotidutta.com` branding.
5. **Descriptive `alt` & `<figcaption>`**: Write a keyword-rich `imageAlt` naming the visible tech logos, the architectural subject, and `credit debajyotidutta.com`.

---

## 5. Topic Clusters, Internal Link Equity & Off-Page Amplification
What updates **automatically** on build vs what you update manually:

### Auto-Generated on `npm run build`
- `out/blog/<slug>/index.html`: `<title>`, `<meta description>`, `rel="canonical"`, `1200×630` OpenGraph/Twitter meta, `TechArticle` + `SpeakableSpecification` + `FAQPage` + `BreadcrumbList` JSON-LD, and semantic `<figure>` (`fetchPriority="high"`, explicit `width={1200} height={630}`).
- `out/sitemap.xml`: Article URL, `<lastmod>`, and `<image:image><image:loc>` entry (plus `/blog/page/<N>/` pagination URLs every 12 posts).
- `out/feed.xml`: RSS 2.0 entry with `<media:content>` hero image.
- `out/blog/search-index.json` & `/blog/` archive/pagination views.

### Manual Internal & External Link Checklist
1. **Cluster Affinity (`src/lib/blogs.ts`)**: If adding a new `category`, register bidirectional links in `CLUSTER_AFFINITY`.
2. **`public/llms.txt`**: Add the new article under `## Featured Engineering Articles`.
3. **Contextual Hub Links**: Link the new slug inside `RelatedGuides` on the most relevant portfolio pages (`/about/`, `/impact/`, `/projects/`, `/experience/`, `/links/`, `/contact/`) and optionally feature top pillar posts in `src/components/Layout/SiteFooter.tsx`.
4. **GitHub Profile Authority (`Debajyoti1/Debajyoti1`)**: Add the post link in `README.md`, bump the `Engineering_Blog-<N>_Deep_Dives` Shields.io badge (verify `HTTP 200`), and push to `main`.
5. **External Authority Syndication (After Deploy)**: Cross-post condensed summaries on **Dev.to**, **Hashnode**, and **Medium** with **`rel="canonical"`** strictly pointing to `https://debajyotidutta.com/blog/<slug>/`.

---

## 6. Mandatory Pre-Deploy Verification
Always run all three checks before deploying `out/`:

```bash
npx tsc --noEmit && npm run build && node scripts/verify-blog-seo.mjs
```

Confirm:
1. **Zero pages exceed `580px` `<title>` width** (`verify-blog-seo.mjs` fails automatically if any rendered `<title>` is `>= 580px`).
2. `meta description <= 165 chars`, `rel="canonical"` present with trailing slash, `TechArticle` + `FAQPage` JSON-LD present, and hero WebP `< 140 KB` exists for every blog post.
3. Zero `@debajyotidutta` or `DebajyotiDuttaResume` strings anywhere in `out/`.
4. Deploy `out/` to `https://debajyotidutta.com/`, then submit the new article URL (and updated `sitemap.xml` if needed) in Google Search Console.
