import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Generate static HTML/CSS/JS in the `out/` directory
  output: "export",

  // Generate /about/index.html instead of /about.html
  trailingSlash: true,

  images: {
    // Required for static export because Next Image Optimization
    // requires a Next.js server by default.
    unoptimized: true,

    // These are irrelevant when unoptimized=true
    // formats: ["image/avif", "image/webp"],
    // deviceSizes: [...],
    // imageSizes: [...],
    // minimumCacheTTL: 60 * 60 * 24 * 365,
  },

  // Compression should be handled by your web server/CDN
  compress: true,

  // Don't expose source maps in production
  productionBrowserSourceMaps: false,

  // Remove X-Powered-By header
  poweredByHeader: false,

  // Generate ETags where supported
  generateEtags: true,

  experimental: {
    inlineCss: true,
    optimizePackageImports: ["react-icons"],
  },
};

export default nextConfig;