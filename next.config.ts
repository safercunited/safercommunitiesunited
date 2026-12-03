import type { NextConfig } from "next";

// Server build for Vercel (S7, D-020): no static export, so the forms can gain server route handlers.
const nextConfig: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  poweredByHeader: false,
  // D-048: the two Growth chapters now sit at the top of the Growth page; old links land on their section.
  async redirects() {
    return [
      { source: "/issues/growth-daily-life/homes-people-can-afford/", destination: "/issues/growth-daily-life/#homes-people-can-afford", permanent: true },
      { source: "/issues/growth-daily-life/racial-inclusion/", destination: "/issues/growth-daily-life/#racial-inclusion", permanent: true },
    ];
  },
};

export default nextConfig;
