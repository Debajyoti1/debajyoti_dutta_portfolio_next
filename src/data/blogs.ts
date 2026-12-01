export type BlogCategory = "React" | "Next.js" | "Node.js" | "Express";

export interface BlogSectionItem {
  id: string;
  heading: string;
  paragraphs: string[];
  code?: {
    language: string;
    caption: string;
    snippet: string;
  };
  bullets?: string[];
}

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogSummary {
  slug: string;
  category: BlogCategory;
  accentColor: string;
  title: string;
  seoTitle: string;
  excerpt: string;
  seoDescription: string;
  publishedAt: string;
  updatedAt: string;
  readingTimeMinutes: number;
  keywords: string[];
}

export interface BlogPost extends BlogSummary {
  takeaways: string[];
  sections: BlogSectionItem[];
  faqs: BlogFaqItem[];
  relatedPage: { label: string; href: string };
}

export const blogPosts: BlogPost[] = [
  {
    slug: "react-performance-rendering-optimization",
    category: "React",
    accentColor: "#3A86FF",
    title: "React Rendering Optimization: Eliminating Wasted Re-Renders at Scale",
    seoTitle: "React Rendering & Performance Guide",
    excerpt:
      "Practical patterns for React 19 state colocation, context splitting, list virtualization, and non-blocking transitions across dashboards serving 20K+ users.",
    seoDescription:
      "Learn practical React performance optimization: state colocation, Context splitting, transitions, memoization discipline, and reducing INP in production apps.",
    publishedAt: "2026-11-12",
    updatedAt: "2026-12-01",
    readingTimeMinutes: 6,
    keywords: [
      "React performance optimization",
      "React rendering patterns",
      "React state colocation",
      "React Context performance",
      "React INP optimization",
    ],
    takeaways: [
      "Colocate frequently changing state close to the leaves before reaching for useMemo or React.memo.",
      "Split high-frequency state Context from dispatch functions so consumers reading actions never re-render.",
      "Use startTransition and deferred values for filterable enterprise tables and telemetry charts.",
    ],
    sections: [
      {
        id: "why-components-over-render",
        heading: "1. State Placement Matters More Than Micro-Memoization",
        paragraphs: [
          "Most sluggish React interfaces do not suffer from React itself being slow — they suffer from lifting fast-changing UI state (search inputs, hover flags, drawer toggles, live timers) too high up the component tree. When top-level layout components hold transient state, every keystroke triggers reconciliation across sidebars, charts, and data tables.",
          "Before wrapping components in React.memo or adding verbose useCallback dependency arrays, push ephemeral state down into dedicated leaf components. Even better, accept heavy subtrees via the children prop so parent state updates keep passed JSX references intact.",
        ],
        code: {
          language: "tsx",
          caption: "Passing children keeps heavy sibling subtrees out of re-render scope",
          snippet: `function WorkspaceShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="layout">
      <FilterSearchBox /> {/* Keystroke state stays isolated here */}
      {children}          {/* Heavy table subtree reference stays stable */}
    </div>
  );
}`,
        },
      },
      {
        id: "splitting-context-without-redux-bloat",
        heading: "2. Split Fast Context Values from Stable Dispatch Actions",
        paragraphs: [
          "Combining auth state, theme state, and action callbacks in a single Context provider object is one of the fastest ways to degrade Interaction to Next Paint (INP) on dashboards. Whenever any property inside the value object changes, every hook consumer re-renders — even components that only invoke a trigger callback.",
          "Separating StateContext and ActionsContext lets buttons, modals, and quick-action toolbars subscribe solely to immutable action references while only display components react to state changes.",
        ],
        bullets: [
          "Keep derived values computed cleanly during render rather than storing duplicate mirror state inside useEffect.",
          "Pair filter state with React useDeferredValue or startTransition so user typing remains instantaneous at 60fps.",
          "When rendering 500+ log rows or link cards, virtualize off-screen rows or use CSS content-visibility: auto.",
        ],
      },
      {
        id: "optimizing-inp-for-production-metrics",
        heading: "3. Measuring Real-World Main-Thread Work for Core Web Vitals",
        paragraphs: [
          "High Interaction to Next Paint (INP) happens when synchronous JSON parsing, heavy third-party widgets, or giant array sorts execute inside a click handler. Deferring expensive chart recalculations inside startTransition keeps input feedback responsive while allowing background UI updates to yield safely.",
          "In production MERN/PERN SaaS dashboards serving 20K–50K users, combining leaf state isolation with batched API query caching consistently trims perceived UI lag by more than 40% without rewriting the app architecture.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I wrap every React component in React.memo by default?",
        answer:
          "No. Premature React.memo adds shallow-prop comparison overhead on every render and breaks easily when inline objects or children change. Fix state colocation and children composition first, then memoize measured bottlenecks or adopt React Compiler.",
      },
      {
        question: "How does state colocation improve Core Web Vitals like INP?",
        answer:
          "Keeping keystroke and hover state inside small leaf components shrinks the number of components React must reconcile and commit on each interaction, keeping main-thread event handling well under 50ms.",
      },
    ],
    relatedPage: { label: "Explore Production Case Studies", href: "/impact/" },
  },
  {
    slug: "nextjs-app-router-seo-static-export-architecture",
    category: "Next.js",
    accentColor: "#B689FA",
    title: "Next.js App Router SEO & Static Export for Sub-Second PageSpeed",
    seoTitle: "Next.js App Router SEO & Static Export",
    excerpt:
      "How to configure Next.js static export, inlineCss, canonical URLs, JSON-LD @graph schemas, and Server/Client boundaries for 100 SEO & near-100 Performance.",
    seoDescription:
      "Master Next.js App Router SEO and static export: canonical links, JSON-LD @graph, inlineCss, Server Component splits, sitemap.ts, and Core Web Vitals.",
    publishedAt: "2026-11-18",
    updatedAt: "2026-12-01",
    readingTimeMinutes: 7,
    keywords: [
      "Next.js App Router SEO",
      "Next.js static export",
      "Next.js Core Web Vitals",
      "Next.js JSON-LD schema",
      "Next.js inlineCss performance",
    ],
    takeaways: [
      "Enable trailingSlash: true alongside strict per-route canonical URLs so static hosts never create duplicate URL variants.",
      "Keep root layout JSON-LD focused on WebSite + Person, and scope ProfilePage, CollectionPage, or TechArticle per route.",
      "Move interactive canvases, search dialogs, and filters into Client Component islands while keeping article prose Server-rendered.",
    ],
    sections: [
      {
        id: "server-client-boundary-seo",
        heading: "1. Keep Content-Rich Pages as Zero-JS Server Components",
        paragraphs: [
          "The biggest SEO and bundle-size mistake in Next.js App Router is stamping 'use client' on top-level page wrappers or long-form content views. When a page only renders headings, semantic sections, code blocks, and internal links, keeping it as a Server Component eliminates unnecessary client hydration JavaScript completely.",
          "Push interactivity strictly down to small client islands (navigation menus, filter tabs, modals, and live simulators) while letting Server Components emit complete semantic HTML on the very first byte.",
        ],
        code: {
          language: "ts",
          caption: "next.config.ts configured for edge-ready static HTML + zero blocking CSS requests",
          snippet: `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    inlineCss: true,
  },
};

export default nextConfig;`,
        },
      },
      {
        id: "structured-data-graph-and-canonicals",
        heading: "2. Clean Canonical Hygiene & Page-Scoped Schema.org @graph",
        paragraphs: [
          "Search engines reward unambiguous entity relationships. Instead of duplicating every schema type across all pages, declare your root WebSite and Person entities once in layout.tsx with stable @id URIs, then reference those IDs from route-specific schemas like AboutPage, CollectionPage, TechArticle, and BreadcrumbList.",
          "Ensure generateStaticParams() covers every dynamic route ([slug]) alongside dynamic app/sitemap.ts and app/robots.ts exports so static builds emit a complete, crawler-friendly directory with matching trailing slashes.",
        ],
        bullets: [
          "Keep page <title> under 60 characters and meta descriptions between 135–160 characters.",
          "Use responsive WebP srcSet variants and mark only true above-the-fold LCP images with fetchPriority='high'.",
          "Apply CSS content-visibility: auto with contain-intrinsic-size on below-the-fold sections to slash initial layout cost.",
        ],
      },
      {
        id: "inlining-critical-css-and-fonts",
        heading: "3. Eliminating Render-Blocking Requests on Static Exports",
        paragraphs: [
          "Even tiny external CSS stylesheets add a full network round-trip before First Contentful Paint (FCP) on slow mobile 4G links. With Next.js App Router inlineCss enabled and self-hosted next/font/google variable WOFF2 fonts, browsers paint typography and layout styles immediately from the initial HTML document.",
          "Paired with immutable 1-year Cache-Control headers for /_next/static/* and /images/* in public/_headers, repeat visits render almost instantaneously.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does output: 'export' hurt Next.js SEO compared to SSR?",
        answer:
          "No. Static HTML files pre-render full semantic markup, meta tags, canonicals, and JSON-LD at build time, giving search crawlers faster Time to First Byte (TTFB) than dynamic Node SSR without server runtime latency.",
      },
      {
        question: "Why use trailingSlash: true on static Next.js sites?",
        answer:
          "Many CDNs and static hosts serve directory indexes (/about/index.html) at /about/. Setting trailingSlash: true aligns Next.js <Link> URLs, canonicals, and sitemap.xml so crawlers never encounter trailing-slash redirect hops.",
      },
    ],
    relatedPage: { label: "View Deployed Apps & Repos", href: "/projects/" },
  },
  {
    slug: "nodejs-api-latency-caching-event-loop",
    category: "Node.js",
    accentColor: "#FFBE0B",
    title: "Cutting Node.js API Latency by ~50%: Event Loop, Caching & Queries",
    seoTitle: "Node.js API Latency & Caching Guide",
    excerpt:
      "Production techniques for halving p95 latency in Node.js services: compound DB indexes, cache-aside invalidation, Promise.all concurrency, and stream backpressure.",
    seoDescription:
      "Cut Node.js API p95 latency by ~50%: event loop safety, DB indexing and lean projections, cache-aside patterns, and resilient async retry queues.",
    publishedAt: "2026-11-24",
    updatedAt: "2026-12-01",
    readingTimeMinutes: 7,
    keywords: [
      "Node.js API latency",
      "Node.js performance tuning",
      "Node.js caching strategies",
      "Node.js event loop blocking",
      "MongoDB PostgreSQL indexing",
    ],
    takeaways: [
      "Eliminate sequential await waterfalls with Promise.all and move heavy CPU tasks off the main event loop.",
      "Combine targeted compound database indexes with narrow field projections before scaling instance counts.",
      "Add short-TTL cache-aside layers with stampede protection on hot read endpoints.",
    ],
    sections: [
      {
        id: "stop-blocking-and-waterfalls",
        heading: "1. Kill Sequential Awaits and Main-Thread Bottlenecks First",
        paragraphs: [
          "Before reaching for clustering or horizontal scaling, audit controller handlers for hidden sequential awaits. Fetching a user profile, workspace permissions, and dashboard counters one after another multiplies network RTT across your database cluster.",
          "Equally critical in Node.js is protecting the single JavaScript event loop: synchronous crypto hashing, huge JSON.stringify telemetry dumps, or unbounded regex matching will stall concurrent requests across every connected client.",
        ],
        code: {
          language: "ts",
          caption: "Cache-aside helper + parallel independent queries with slim projections",
          snippet: `export async function getTenantDashboard(tenantId: string) {
  const cacheKey = \`dash:\${tenantId}\`;
  const cached = await cache.get<DashboardDTO>(cacheKey);
  if (cached) return cached;

  const [metrics, recentOrders] = await Promise.all([
    MetricsModel.findOne({ tenantId }).select("activeUsers latencyMs").lean(),
    OrdersModel.find({ tenantId }).sort({ createdAt: -1 }).limit(20).lean(),
  ]);

  const payload = { metrics, recentOrders };
  await cache.set(cacheKey, payload, { ttlSeconds: 60 });
  return payload;
}`,
        },
      },
      {
        id: "database-indexing-and-lean-payloads",
        heading: "2. Compound Indexes, Lean Queries & Payload Trimming",
        paragraphs: [
          "In MongoDB and PostgreSQL workloads handling millions of rows, unindexed sort+filter combinations force collection scans that spike p95 latency under peak load. Designing ESR-aligned compound indexes (Equality, Sort, Range) and fetching only required columns via .select()/.lean() cuts both database CPU and JSON serialization overhead dramatically.",
          "In real production HRMS and healthcare routing backends handling ~5M prescription orders, query tuning plus response compression and caching cut API latency by ~50% while lowering database instance spend.",
        ],
        bullets: [
          "Always enforce max connection pool sizes (poolSize) aligned with database core limits.",
          "Stream large CSV/JSON exports with pipeline() instead of buffering entire files into V8 heap memory.",
          "Offload transactional email/SMS spikes to decoupled retry queues (e.g., AWS SES/SNS dead-letter patterns).",
        ],
      },
      {
        id: "resilient-queues-and-retries",
        heading: "3. Offloading Spikes to Resilient Background Workflows",
        paragraphs: [
          "Synchronous third-party webhooks and notification providers will eventually slow down or throttle your API threads. Decoupling non-blocking side effects into durable background queues with exponential backoff keeps HTTP responses deterministic and boosts notification delivery reliability to 99.9%+.",
        ],
      },
    ],
    faqs: [
      {
        question: "What single optimization usually cuts Node.js API latency the most?",
        answer:
          "Adding missing compound indexes paired with cache-aside reads on repeated hot queries typically delivers the largest immediate p95 latency drop — often 35% to 55% — without changing infrastructure.",
      },
      {
        question: "Why use .lean() in Mongoose or slim SQL projections?",
        answer:
          "Skipping Mongoose document hydration and omitting unused blob columns shrinks Node heap allocations, speeds up V8 garbage collection, and reduces network payload size sent over JSON.",
      },
    ],
    relatedPage: { label: "Test the Live Architecture Sandbox", href: "/impact/#sandbox" },
  },
  {
    slug: "express-production-architecture-rbac-security",
    category: "Express",
    accentColor: "#FB5607",
    title: "Production Express.js Architecture: RBAC, Validation & Zero-Downtime",
    seoTitle: "Production Express.js & RBAC Guide",
    excerpt:
      "Structuring scalable Express.js APIs with layered services, schema validation, JWT + RBAC guards, sliding-window rate limits, and Docker graceful shutdown.",
    seoDescription:
      "Build production-ready Express.js REST APIs with modular layering, Zod schema validation, JWT RBAC middleware, rate limiting, and graceful SIGTERM handling.",
    publishedAt: "2026-11-29",
    updatedAt: "2026-12-01",
    readingTimeMinutes: 6,
    keywords: [
      "Express.js architecture",
      "Express RBAC middleware",
      "Express TypeScript REST API",
      "Express error handling",
      "Express Docker graceful shutdown",
    ],
    takeaways: [
      "Keep Express controllers thin: validate inputs at the edge, delegate business logic to pure services, and centralize error responses.",
      "Enforce stateless JWT verification alongside fine-grained RBAC role/permission middleware per route.",
      "Always trap SIGTERM/SIGINT signals to stop accepting new sockets and flush in-flight DB transactions before container exit.",
    ],
    sections: [
      {
        id: "layered-modules-and-validation",
        heading: "1. Enforce Clean Controller -> Service -> Repository Boundaries",
        paragraphs: [
          "Express gives total freedom, which is why sprawling enterprise Express apps quickly turn into tangled route callbacks mixing SQL queries, req.body checks, and external HTTP calls. Separating HTTP transport (routes/controllers) from domain logic (services) and persistence (repositories) makes unit testing straightforward and keeps endpoints predictable.",
          "Validate params, query strings, and JSON bodies immediately in middleware before touching controllers, rejecting malformed payloads cleanly with HTTP 400 details.",
        ],
        code: {
          language: "ts",
          caption: "Composable RBAC guard + Express 5-safe centralized error handler",
          snippet: `export const requirePermission =
  (permission: string): RequestHandler =>
  (req, res, next) => {
    const user = req.auth;
    if (!user) return res.status(401).json({ error: "Unauthorized" });
    if (!user.permissions.includes(permission)) {
      return res.status(403).json({ error: "Forbidden: missing permission" });
    }
    return next();
  };

export const errorMiddleware: ErrorRequestHandler = (err, _req, res, _next) => {
  const status = err.statusCode ?? 500;
  res.status(status).json({
    error: status >= 500 ? "Internal Server Error" : err.message,
  });
};`,
        },
      },
      {
        id: "security-and-rate-limiting",
        heading: "2. Hardening Express Middleware for Multi-Tenant APIs",
        paragraphs: [
          "Public and B2B Express APIs need layered defense at the gateway and process levels: strict CORS allowlists, security response headers via Helmet, bounded express.json({ limit: '100kb' }) payload limits, and route-specific rate limiters protecting auth and OTP endpoints against credential stuffing.",
          "For multi-tenant SaaS systems, always attach normalized tenant context onto req.auth from signed JWT claims rather than trusting client-supplied tenant IDs in request bodies.",
        ],
        bullets: [
          "Set app.set('trust proxy', 1) behind Nginx/ALB so req.ip and rate limiters see real client IPs.",
          "Never leak stack traces, internal SQL messages, or secrets in production error JSON responses.",
          "Attach correlation IDs (X-Request-Id) across logs so distributed microservice traces stay debuggable.",
        ],
      },
      {
        id: "graceful-shutdown-containers",
        heading: "3. Zero-Downtime Docker Deployments with Graceful SIGTERM",
        paragraphs: [
          "During rolling deploys on ECS, Kubernetes, or Docker Swarm, killing an Express process immediately drops active HTTP responses with 502 Bad Gateway errors. Calling server.close() on SIGTERM stops incoming connections while letting in-flight database writes finish cleanly before closing pool clients.",
        ],
      },
    ],
    faqs: [
      {
        question: "How should async errors be handled cleanly in Express?",
        answer:
          "Express 5 catches rejected async promises automatically, while in Express 4 you should wrap async route handlers with a small catchAsync helper or pass errors to next(err) so the centralized ErrorRequestHandler catches everything consistently.",
      },
      {
        question: "Why set trust proxy in Express behind Nginx or Cloud Load Balancers?",
        answer:
          "Without trust proxy enabled, Express treats the reverse proxy IP as req.ip for every visitor, breaking IP-based rate limiting, audit logs, and secure cookie detection.",
      },
    ],
    relatedPage: { label: "See Career & Backend Experience", href: "/experience/" },
  },
];

export const blogSummaries: BlogSummary[] = blogPosts.map(
  ({
    slug,
    category,
    accentColor,
    title,
    seoTitle,
    excerpt,
    seoDescription,
    publishedAt,
    updatedAt,
    readingTimeMinutes,
    keywords,
  }) => ({
    slug,
    category,
    accentColor,
    title,
    seoTitle,
    excerpt,
    seoDescription,
    publishedAt,
    updatedAt,
    readingTimeMinutes,
    keywords,
  })
);
