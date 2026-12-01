export type BlogCategory = "React" | "Next.js" | "Node.js" | "Express" | "Nginx" | "Python" | "Rust";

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
  {
    slug: "nginx-reverse-proxy-production-setup",
    category: "Nginx",
    accentColor: "#FF006E",
    title: "Nginx as a Reverse Proxy: Production Architecture for Node & Docker",
    seoTitle: "Nginx Reverse Proxy Production Setup Guide",
    excerpt:
      "How Nginx protects backend Node.js, Python, and Docker services with TLS termination, upstream keepalive pooling, WebSockets, rate limits, and response buffering.",
    seoDescription:
      "Configure Nginx as a production reverse proxy: upstream keepalive pools, SSL/TLS termination, WebSockets, X-Forwarded-For headers, and caching.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    readingTimeMinutes: 6,
    keywords: [
      "Nginx reverse proxy",
      "Nginx Node.js production config",
      "Nginx upstream keepalive",
      "Nginx WebSocket proxy",
      "Nginx Docker SSL termination",
    ],
    takeaways: [
      "Never expose Node.js or FastAPI containers directly to public traffic; terminate TLS and buffer slow clients at Nginx.",
      "Enable upstream keepalive with proxy_http_version 1.1 so Nginx reuses backend TCP sockets instead of exhausting ephemeral ports.",
      "Always forward Host, X-Real-IP, and X-Forwarded-Proto headers so Express or FastAPI apps reconstruct client IPs and origins accurately.",
    ],
    sections: [
      {
        id: "why-reverse-proxy-in-front-of-apps",
        heading: "1. Why Put Nginx in Front of Node.js or Python Services",
        paragraphs: [
          "Application servers like Express, Fastify, Flask, or FastAPI are optimized for routing application logic — not for handling thousands of slow mobile 3G sockets, TLS handshakes, HTTP/2 multiplexing, or bursty static asset requests. Placing Nginx in front as a reverse proxy absorbs slow-client buffering in C memory while freeing application workers to finish requests in milliseconds.",
          "Across containerized production stacks (like Dockerized MERN apps sharing a single VPS or ECS cluster), a single Nginx ingress also handles virtual-host routing by subdomain (api., file., url.), gzip/Brotli compression, and zero-downtime blue/green upstream swaps.",
        ],
        code: {
          language: "nginx",
          caption: "Production Nginx server block with keepalive upstream, proxy headers & WebSocket support",
          snippet: `upstream node_backend {
    server 127.0.0.1:4000;
    keepalive 64;
}

server {
    listen 443 ssl http2;
    server_name api.example.com;

    location / {
        proxy_pass http://node_backend;
        proxy_http_version 1.1;
        proxy_set_header Connection "";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 60s;
    }
}`,
        },
      },
      {
        id: "keepalive-websockets-and-caching",
        heading: "2. Keepalive Pools, WebSocket Upgrades & Static Offloading",
        paragraphs: [
          "By default, Nginx opens a brand-new HTTP/1.0 connection to upstream backends on every proxied request and closes it immediately. Under 500+ req/s spikes, this quickly creates thousands of TIME_WAIT sockets. Adding keepalive 64 inside the upstream block alongside proxy_http_version 1.1 turns upstream calls into persistent pooled connections.",
          "For WebSockets (/socket.io or /ws), explicitly pass Upgrade $http_upgrade and Connection 'upgrade' inside a dedicated location block, while serving static uploads and immutable assets directly from disk or CDN headers without ever waking Node.js.",
        ],
        bullets: [
          "Pair Nginx proxy headers with app.set('trust proxy', 1) inside Express so req.ip reflects real visitor addresses.",
          "Use limit_req_zone at the Nginx layer to shed abusive bot bursts before they touch database pools.",
          "Set client_max_body_size deliberately (e.g., 20m for file-sharing uploads, 1m for JSON APIs) to block payload DoS.",
        ],
      },
      {
        id: "graceful-reloads-and-observability",
        heading: "3. Zero-Downtime Config Reloads & Upstream Health Checks",
        paragraphs: [
          "Running nginx -t && nginx -s reload validates syntax cleanly and forks new worker processes while existing workers finish serving open connections gracefully — allowing TLS cert renewals and upstream container rotations without dropping active requests.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why set proxy_http_version 1.1 with Connection '' in Nginx?",
        answer:
          "Nginx defaults to HTTP/1.0 for upstream proxy_pass, which closes TCP connections after each response. Switching to HTTP/1.1 and clearing the Connection header enables persistent upstream keepalive socket reuse.",
      },
      {
        question: "Does Nginx reverse proxy add noticeable latency to Node.js APIs?",
        answer:
          "Over loopback or local Docker bridges, Nginx typically adds under 0.3ms of proxy overhead while saving far more overall latency by handling TLS, compression, and slow-client buffering outside the Node event loop.",
      },
    ],
    relatedPage: { label: "Test Failover in Architecture Sandbox", href: "/impact/#sandbox" },
  },
  {
    slug: "why-nginx-is-faster-than-apache",
    category: "Nginx",
    accentColor: "#3A86FF",
    title: "Why Nginx Is Faster Than Apache: Event-Driven vs Process Architecture",
    seoTitle: "Why Nginx Is Faster Than Apache Explained",
    excerpt:
      "Inside the C10K architecture difference: how Nginx's asynchronous epoll event loop serves tens of thousands of concurrent sockets using a fraction of Apache's RAM.",
    seoDescription:
      "Why Nginx beats Apache under high concurrency: non-blocking epoll event loops vs process/thread MPM, memory efficiency, and sendfile static I/O.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    readingTimeMinutes: 6,
    keywords: [
      "why Nginx is faster than Apache",
      "Nginx vs Apache architecture",
      "Nginx epoll C10K problem",
      "Apache prefork vs Nginx",
      "high concurrency web server",
    ],
    takeaways: [
      "Classic Apache prefork spawns dedicated processes/threads per active socket, causing steep RAM growth and context-switching overhead under high concurrency.",
      "Nginx runs a small fixed pool of single-threaded workers using OS epoll/kqueue event loops to multiplex 10,000+ connections cleanly in minimal RAM.",
      "Disabling per-request .htaccess directory scans plus using kernel sendfile() makes Nginx dramatically faster for static files and reverse proxying.",
    ],
    sections: [
      {
        id: "c10k-process-vs-event-loop",
        heading: "1. Thread-Per-Connection Blocking vs Asynchronous Event Loops",
        paragraphs: [
          "Apache HTTP Server originally popularized the process-driven (Prefork MPM) model: each incoming connection maps to an OS process or thread (especially when running legacy mod_php). That works smoothly at low traffic, but at 5,000 concurrent keepalive users — the classic C10K problem — allocating thousands of thread stacks consumes gigabytes of RAM and triggers heavy CPU context switching.",
          "Nginx was built specifically to solve C10K using an asynchronous, non-blocking event-driven loop. Instead of dedicating a worker thread to wait on a slow client, each Nginx worker process leverages epoll (Linux) or kqueue (BSD/macOS) to handle thousands of simultaneous sockets inside a tiny, predictable memory footprint (~10–25 MB per worker).",
        ],
        code: {
          language: "nginx",
          caption: "Minimal worker & zero-copy kernel sendfile tuning for high-concurrency Nginx nodes",
          snippet: `worker_processes auto;
worker_rlimit_nofile 65535;

events {
    worker_connections 4096;
    use epoll;
    multi_accept on;
}

http {
    sendfile on;
    tcp_nopush on;
    tcp_nodelay on;
    keepalive_timeout 30;
}`,
        },
      },
      {
        id: "htaccess-and-zero-copy-static-files",
        heading: "2. Zero-Copy Static Serving & Avoiding .htaccess Directory Walks",
        paragraphs: [
          "Even when comparing Apache's newer Event MPM against Nginx, two architectural behaviors widen the gap on static assets and reverse-proxy routing. First, Apache commonly evaluates .htaccess override files on every directory segment along a URL path (/var/www/html/app/...), triggering repeated filesystem stat() syscalls per request.",
          "Second, Nginx intentionally skips per-directory .htaccess parsing in favor of compiled in-memory location trees and pairs that with kernel sendfile() zero-copy transfers — streaming static bundles directly from OS page cache to network NIC buffers without copying data through user-space memory.",
        ],
        bullets: [
          "Nginx memory stays nearly flat as concurrent idle keepalive connections scale from 500 to 20,000.",
          "Apache remains useful when shared-hosting users require decentralized .htaccess rules or legacy module ecosystems.",
          "In modern cloud architectures, Nginx also serves as the unified ingress layer in front of microservices and SPAs.",
        ],
      },
      {
        id: "when-differences-actually-show-up",
        heading: "3. Where the Speed Difference Matters Most in Production",
        paragraphs: [
          "For tiny sites serving 10 requests per second from an in-memory PHP/Node upstream, Apache Event MPM and Nginx will look nearly identical on average latency. Where Nginx pulls decisively ahead is tail latency (p95/p99) under traffic bursts, slow mobile clients, concurrent WebSockets, and high-throughput static file/API proxying on cost-constrained cloud VMs.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Nginx always faster than Apache for dynamic APIs too?",
        answer:
          "Dynamic business logic speed depends primarily on your backend runtime and database, not just the web server. However, Nginx still improves overall dynamic throughput and tail latency by terminating TLS, buffering slow clients, and pooling persistent connections efficiently.",
      },
      {
        question: "Does Apache Event MPM close the gap with Nginx?",
        answer:
          "Apache Event MPM reduces thread blocking compared to Prefork by handing idle keepalive sockets to listener threads, making it much closer — though Nginx still generally retains lower baseline memory per 10K connections and avoids .htaccess traversal overhead.",
      },
    ],
    relatedPage: { label: "Explore Enterprise Impact Metrics", href: "/impact/" },
  },
  {
    slug: "python-vs-nodejs-performance-benchmark-comparison",
    category: "Node.js",
    accentColor: "#FFBE0B",
    title: "Python vs Node.js: Which One Is Faster for Real Backend Workloads?",
    seoTitle: "Python vs Node.js Speed Comparison Guide",
    excerpt:
      "A practical benchmark-backed breakdown of Node.js (V8 + Fastify/Express) vs Python (FastAPI + uvicorn): concurrency, JIT execution, I/O throughput, and AI/CPU trade-offs.",
    seoDescription:
      "Compare Python vs Node.js speed honestly: V8 JIT vs CPython GIL, Fastify vs FastAPI/Flask concurrency, JSON serialization throughput, and when to pick each.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    readingTimeMinutes: 7,
    keywords: [
      "Python vs Node.js performance",
      "which is faster Python or Node.js",
      "Fastify vs FastAPI benchmark",
      "Node.js V8 vs Python GIL",
      "backend runtime comparison",
    ],
    takeaways: [
      "For raw HTTP JSON routing, real-time APIs, and concurrent database/microservices I/O, Node.js (especially Fastify on V8) consistently beats Python in throughput and p95 latency.",
      "Modern async Python (FastAPI + uvicorn/uvloop) narrows the async I/O gap significantly, though pure-Python serialization and per-request overhead still trail V8 JIT.",
      "For heavy numerical computing, ML inference, or data science pipelines backed by C/Rust extensions (NumPy, PyTorch, Polars), Python wins developer productivity and native speed.",
    ],
    sections: [
      {
        id: "runtime-engine-v8-vs-cpython",
        heading: "1. V8 JIT Compilation vs CPython Bytecode & the GIL",
        paragraphs: [
          "At the engine level, Node.js executes JavaScript on Google's V8 engine using Just-In-Time (JIT) compilation, compiling hot functions and JSON serialization paths directly into optimized machine code paired natively with libuv's asynchronous event loop from day one.",
          "Standard CPython interprets bytecode with much higher per-instruction overhead, and classic WSGI frameworks (sync Flask or Django) historically relied on multi-process workers (Gunicorn) because of the Global Interpreter Lock (GIL). Even as async frameworks like FastAPI + uvloop dramatically improve I/O concurrency, pure-Python loop execution and Pydantic/JSON parsing cost noticeably more CPU per request than V8.",
        ],
        code: {
          language: "ts",
          caption: "Comparing Fastify (Node) vs FastAPI (Python) containerized HTTP throughput pattern",
          snippet: `// Fastify (Node.js): schema-compiled JSON serializer + async libuv I/O
fastify.get("/health-bench", {
  schema: {
    response: { 200: { type: "object", properties: { ok: { type: "boolean" }, ts: { type: "number" } } } },
  },
}, async () => ({ ok: true, ts: Date.now() }));

// Python FastAPI (uvicorn --workers N --loop uvloop):
// Great async DX with Pydantic validation; scale multi-worker processes across CPU cores`,
        },
      },
      {
        id: "io-bound-vs-cpu-bound-workloads",
        heading: "2. I/O-Bound Microservices vs CPU & AI/ML Pipelines",
        paragraphs: [
          "In real Dockerized benchmarks (matching my own Fastify Node vs FastAPI Python vs Actix Rust comparison repositories), Node.js handles high-concurrency REST/JSON endpoints, WebSockets, BFF gateways, and SaaS CRUD traffic with higher requests-per-second per vCPU and lower tail latency than Python.",
          "Flip the workload to OCR/PDF parsing, vector embeddings, tabular ETL, or machine learning inference, and the equation reverses: Python acts as a thin orchestrator calling C, C++, CUDA, and Rust libraries (NumPy, PyTorch, FastAPI workers) where raw Python speed stops being the bottleneck.",
        ],
        bullets: [
          "Pick Node.js (Fastify/Express/Next.js) for real-time apps, BFF gateways, SSR web apps, and TypeScript full-stack velocity.",
          "Pick Python (FastAPI/Flask) for AI/LLM microservices, analytics pipelines, automation workers, and ML model serving.",
          "In polyglot architectures (like a Resume AI platform), run Node/React for user-facing APIs and hand heavy parsing/LLM tasks to Python workers over queues — or move extreme hot loops to Rust (Actix).",
        ],
      },
      {
        id: "database-bottleneck-reality",
        heading: "3. The Production Reality: Databases Usually Dictate Speed First",
        paragraphs: [
          "Before migrating runtimes solely for raw benchmark bragging rights, measure where wall-clock milliseconds go. If an endpoint waits 85ms on an unindexed PostgreSQL or MongoDB query, switching from Python to Node.js (or even Rust) saves 3–8ms — whereas adding an index and cache-aside layer saves 60ms+ regardless of language.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Node.js always faster than Python?",
        answer:
          "For pure HTTP/JSON throughput, WebSockets, and standard backend glue logic, yes — V8 JIT gives Node.js a clear speed and memory efficiency advantage. For data science and ML workloads leveraging C/CUDA libraries like NumPy or PyTorch, Python often matches or beats Node because the heavy compute runs natively outside Python.",
      },
      {
        question: "Can Python handle high concurrency like Node.js using FastAPI?",
        answer:
          "Yes, FastAPI running on uvicorn with uvloop uses asynchronous coroutines similar in concept to Node's event loop, handling thousands of concurrent I/O connections well — though running multiple worker processes across CPU cores is still standard to offset Python's higher per-request CPU cost.",
      },
    ],
    relatedPage: { label: "See Multi-Runtime API Benchmark Repos", href: "/projects/" },
  },
  {
    slug: "why-rust-competes-with-cpp-linux-kernel",
    category: "Rust",
    accentColor: "#FB5607",
    title: "Why Rust Competes With C/C++ and Entered the Linux Kernel",
    seoTitle: "Why Rust Competes With C++ & Linux Kernel",
    excerpt:
      "How compile-time ownership, zero-cost abstractions, and fearless concurrency let Rust match C/C++ bare-metal speed — and why the Linux kernel adopted it.",
    seoDescription:
      "Discover why Rust rivals C and C++ without a garbage collector, eliminates ~70% of memory-safety bugs at compile time, and entered the Linux kernel.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    readingTimeMinutes: 7,
    keywords: [
      "why Rust competes with C++",
      "Rust in the Linux kernel",
      "Rust ownership memory safety",
      "Rust zero-cost abstractions",
      "systems programming Rust vs C++",
    ],
    takeaways: [
      "Rust delivers C/C++ predictable latency with zero garbage collector overhead by resolving memory cleanup statically through ownership and lifetimes.",
      "Compile-time borrow checking and Send/Sync traits eliminate use-after-free, buffer overflows, and data races before binaries even compile.",
      "The Linux kernel adopted Rust (6.1+) so new drivers and subsystems gain strict type-checked safety invariants while isolating unsafe C FFI cleanly.",
    ],
    sections: [
      {
        id: "zero-cost-bare-metal-speed",
        heading: "1. Bare-Metal C/C++ Speed Without Garbage Collection",
        paragraphs: [
          "Until Rust matured, systems engineers faced a binary trade-off: accept memory-safe runtimes backed by a garbage collector (Go, Java, Node.js) with unpredictable tail-latency pauses, or drop down to C and C++ for bare-metal throughput and direct hardware control while carrying all manual pointer risk.",
          "Rust broke that deadlock with zero-cost abstractions. Because ownership, move semantics, and RAII-style Drop traits track resource lifetimes completely at compile time via LLVM codegen, compiled Rust binaries emit tight machine code matching C/C++ — powering high-throughput HTTP servers (like Actix Web), multi-threaded CLIs, and kernel modules without a runtime GC.",
        ],
        code: {
          language: "rust",
          caption: "Compile-time ownership prevents use-after-free & isolates unsafe FFI cleanly",
          snippet: `// 1. Ownership eliminates dangling pointers & double-frees at compile time
fn process_packet(buf: Vec<u8>) -> usize {
    buf.len() // buf is deterministically dropped cleanly when scope ends
}

// 2. Hardware/kernel FFI stays strictly quarantined inside narrow unsafe wrappers
pub fn wrap_c_buffer<'a>(ptr: *const u8, len: usize) -> Option<&'a [u8]> {
    if ptr.is_null() { return None; }
    // SAFETY: Caller guarantees ptr is valid for 'a and len bytes
    Some(unsafe { core::slice::from_raw_parts(ptr, len) })
}`,
        },
      },
      {
        id: "eliminating-memory-and-concurrency-cves",
        heading: "2. Preventing ~70% of Systems Vulnerabilities at Compile Time",
        paragraphs: [
          "Across decades of large C and C++ codebases — operating systems, browsers, hypervisors, and network daemons — security audits from Microsoft, Google, and Mozilla consistently trace roughly two-thirds of high-severity vulnerabilities back to memory safety bugs: use-after-free, out-of-bounds reads/writes, double frees, and race conditions.",
          "Rust's borrow checker enforces one strict aliasing rule everywhere outside unsafe blocks: at any given moment, a resource has either one mutable reference (&mut T) or multiple shared immutable references (&T), never both. Combined with Send and Sync marker traits, data races across threads become compiler errors rather than intermittent 3 a.m. production crashes.",
        ],
        bullets: [
          "No null pointers in safe Rust: Option<T> forces explicit handling of missing values at every call site.",
          "Errors are explicit values via Result<T, E>, ensuring driver and syscall error paths cannot silently be dropped.",
          "Cargo, rustdoc, and built-in unit tests unify dependency resolution, cross-compilation, and benchmarking compared to fragmented CMake setups.",
        ],
      },
      {
        id: "why-linux-kernel-accepted-rust",
        heading: "3. Why the Linux Kernel Merged First-Class Rust Support",
        paragraphs: [
          "Adding a second systems language to Linux — merged officially starting with Linux 6.1 — was unprecedented, driven by practical kernel engineering economics rather than hype. Over 70% of Linux code lives in device drivers, filesystems, and network interfaces where complex lock lifetimes and error cleanup paths are extraordinarily error-prone in C.",
          "Rather than rewriting tens of millions of lines of battle-tested C core code, Rust-for-Linux wraps kernel C APIs (locks, memory allocations, reference counters) inside safe Rust abstractions. Kernel reviewers can audit a small C-binding unsafe layer once, then let the compiler verify lock invariants and lifetime safety across every new driver built on top.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Rust actually as fast as C and C++?",
        answer:
          "Yes — for idiomatic systems workloads, Rust compiles to native machine instructions via LLVM with no garbage collector, no runtime VM, and strict bounds/aliasing guarantees that even help compilers auto-vectorize loops cleanly alongside C/C++.",
      },
      {
        question: "Why did the Linux kernel adopt Rust instead of migrating drivers to Go or modern C++?",
        answer:
          "Kernels cannot tolerate garbage collection runtimes (eliminating Go) or hidden runtime exceptions/ABI fragility cleanly. Rust runs bare-metal in no_std environments cleanly and enforces stronger compile-time aliasing and thread invariants than C++.",
      },
    ],
    relatedPage: { label: "Inspect Rust Projects on Portfolio", href: "/projects/" },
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
