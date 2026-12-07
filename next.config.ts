import type { NextConfig } from "next";

// Placeholder mode: shown in dev + Vercel preview deploys, hidden in production builds.
const showPlaceholders =
  process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS ??
  (process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV !== "production" ? "true" : "false");

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_SHOW_PLACEHOLDERS: showPlaceholders },
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600, 1920],
  },
  async redirects() {
    return [
      { source: "/brands", destination: "/how-we-work", statusCode: 301 },
      // Work is replaced by How We Work until there are enough real case studies. Temporary, so it can come back.
      { source: "/work", destination: "/how-we-work", permanent: false },
      // Insights is hidden until at least 3 real articles exist.
      { source: "/insights", destination: "/", permanent: false },
      { source: "/insights/:path*", destination: "/", permanent: false },
      // Old placeholder case-study URLs from the previous site.
      {
        source:
          "/work/:slug(glowveda-skincare-launch|skyvale-lead-engine|masalaa-weekend-orders|threadhaus-drop-07|nimbus-sleep-scale|lumen-labs-pipeline)",
        destination: "/how-we-work",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
