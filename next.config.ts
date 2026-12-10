import type { NextConfig } from "next";

// Old content-factory portal paths now land on the holding site.
const OLD_PORTAL = ["login", "welcome", "reels", "studio", "projects", "settings", "admin", "formats", "learning", "persona", "redpill", "runs", "sources", "auth"];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return OLD_PORTAL.flatMap((p) => [
      { source: `/${p}`, destination: "/", permanent: false },
      { source: `/${p}/:path*`, destination: "/", permanent: false },
    ]);
  },
};

export default nextConfig;
