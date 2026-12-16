import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Addresses from the old Pixieset site, so old search results and links land on the right page.
  async redirects() {
    const to = (destination: string, sources: string[]) =>
      sources.map((source) => ({ source, destination, permanent: true }));
    return [
      ...to("/work", ["/portfolio", "/portfolio/:path*", "/gallery", "/galleries", "/galleries/:path*", "/sports", "/videography", "/films", "/video"]),
      ...to("/capabilities", ["/services", "/pricing", "/investment", "/photography", "/sessions"]),
      ...to("/contact", ["/contact-me", "/book", "/booking", "/inquire", "/inquiry", "/work-with-me", "/client-access"]),
      ...to("/about", ["/about-me", "/meet-ambrina"]),
      ...to("/", ["/home", "/blog", "/blog/:path*"]),
    ];
  },
  partialPrefetching: true,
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
