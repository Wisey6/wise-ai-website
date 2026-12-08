import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  pageExtensions: ["ts", "tsx", "mdx"],
  async redirects() {
    const to = (source: string, destination: string) => ({ source, destination, permanent: true });
    return [
      // Addresses from the old hand-written site.
      to("/index.html", "/"),
      to("/agents.html", "/services/ai-agents"),
      to("/work.html", "/work"),
      to("/book.html", "/book"),
      to("/quiz.html", "/book"),
      to("/roi.html", "/book"),
      to("/privacy.html", "/privacy"),
      to("/terms.html", "/terms"),
      to("/decide.html", "/"),
      to("/os/:path*", "/"),
      to("/admin/:path*", "/"),
      to("/mockups/:path*", "/"),
    ];
  },
};

export default createMDX({})(nextConfig);
