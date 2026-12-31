import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  poweredByHeader: false,
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  experimental: {
    agentUpgrade: "security",
  },
  async rewrites() {
    return [
      // Browsers request /favicon.ico by default; serve the editorial monogram
      // PNG so the tab icon matches the brand without needing a static .ico file.
      { source: "/favicon.ico", destination: "/icon" },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.pragadeeswaran.com" }],
        destination: "https://pragadeeswaran.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "pragadeesportfolio.vercel.app" }],
        destination: "https://pragadeeswaran.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    const buildDate = new Date().toUTCString();
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // Static-compatible CSP. Next.js prerenders inline hydration/flight
          // scripts and JSON-LD, so script-src needs 'unsafe-inline' unless the
          // whole site is switched to dynamic nonce rendering.
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' https://*.googletagmanager.com https://challenges.cloudflare.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com",
              "font-src 'self'",
              "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://challenges.cloudflare.com",
              "worker-src 'self' blob:",
              "manifest-src 'self'",
              "media-src 'self'",
              "frame-src https://challenges.cloudflare.com",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
              "upgrade-insecure-requests",
            ].join("; "),
          },
          // Surface a sane Last-Modified so SEO crawlers don't think the page
          // was published in the past (some auditors flag a missing/wrong
          // server clock, aka the ":servertime" warning).
          { key: "Last-Modified", value: buildDate },
          { key: "Link", value: '</llms.txt>; rel="describedby"' },
        ],
      },
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value: '</index.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"',
          },
        ],
      },
      {
        source: "/projects",
        headers: [
          {
            key: "Link",
            value: '</projects.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"',
          },
        ],
      },
      {
        source: "/resume",
        headers: [
          {
            key: "Link",
            value: '</resume.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"',
          },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400" },
          { key: "Last-Modified", value: buildDate },
        ],
      },
      {
        source: "/llms-full.txt",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400" },
          { key: "Last-Modified", value: buildDate },
        ],
      },
      {
        source: "/:path*.md",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400" },
          { key: "Last-Modified", value: buildDate },
        ],
      },
      {
        source: "/sitemap.xml",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400" },
          { key: "Last-Modified", value: buildDate },
        ],
      },
      {
        source: "/robots.txt",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400" },
          { key: "Last-Modified", value: buildDate },
        ],
      },
      {
        source: "/logos/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" },
        ],
      },
      {
        source: "/icons/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" },
        ],
      },
      {
        source: "/resume.pdf",
        headers: [
          { key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" },
        ],
      },
    ];
  },
  images: {
    minimumCacheTTL: 60,
    // Serve AVIF where supported (smaller than WebP), falling back to WebP.
    formats: ["image/avif", "image/webp"],

    // Allow using local API routes (with query strings) as Image src,
    // e.g. /api/github-og?owner=...&repo=...
    // `search` is an exact match in Next.js, so it is omitted for the OG route
    // (its owner/repo/v params are validated by the route itself).
    localPatterns: [
      {
        pathname: "/api/github-og",
      },
      {
        pathname: "/logos/**",
        search: "",
      },
    ],
    remotePatterns: [
      { protocol: "https", hostname: "opengraph.githubassets.com" },
      { protocol: "https", hostname: "github.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "source.boringavatars.com" },
      { protocol: "https", hostname: "cdn.jsdelivr.net" },
      { protocol: "https", hostname: "cdn.simpleicons.org" },
      { protocol: "https", hostname: "logo.clearbit.com" },
      { protocol: "https", hostname: "jeevavelu.org" },
      { protocol: "https", hostname: "blogger.googleusercontent.com" },
    ],
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
