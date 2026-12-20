/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // 26.10.2026 — src/instrumentation.ts starts the reserved-payment check.
  experimental: { instrumentationHook: true },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  // 20.12.2026 — blog articles merged/renamed for search; old addresses keep working.
  async redirects() {
    return [
      { source: "/blog/what-is-a-wire-service", destination: "/blog/press-release-distribution", permanent: true },
      { source: "/blog/press-release-guide", destination: "/blog/how-to-write-a-press-release", permanent: true },
      { source: "/blog/why-50-newspapers", destination: "/blog/local-news-press-release", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/reteaua-noastra",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
