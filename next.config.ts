import type { NextConfig } from "next";

/**
 * A fully static site: `pnpm build` writes plain HTML, JS and CSS to `out/`, to be served by any
 * static host or CDN. There is no Next.js server: every page loads its data in the browser straight
 * from the API at NEXT_PUBLIC_API_URL, and the browser's sign-in lives in the API's httpOnly cookie.
 *
 * Static exports cannot send response headers, so the security headers are in `public/_headers`
 * (Netlify / Cloudflare Pages format); copy them into your host's settings if it uses another format.
 */
const nextConfig: NextConfig = {
  output: "export",
  // /jobs -> out/jobs/index.html, which every static host serves without rewrite rules.
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  // The development badge sat on top of the sidebar's Sign out button.
  devIndicators: { position: "bottom-right" },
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
