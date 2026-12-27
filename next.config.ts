import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  // Addresses from the old WordPress site.
  async redirects() {
    const moved = {
      "/blog": "/insights",
      "/feed": "/insights",
      "/category/:path*": "/insights",
      "/author/:path*": "/insights",
      "/wp-sitemap.xml": "/sitemap.xml",
      "/designing-a-futuristic-website-for-innopulsez-empowering-businesses-with-ai-solutions": "/services/ai-agents",
      "/designing-a-futuristic-website-for-innopulsez-a-guide-to-ai-solutions": "/services/ai-agents",
      "/designing-a-professional-and-futuristic-website-for-innopulsez": "/services/web-engineering",
      "/designing-a-professional-futuristic-website-for-innopulsez": "/services/web-engineering",
    };
    return Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
