import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholders SVG en attendant les vraies photos JPG/WebP
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
