import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // API endpoints are served internally by Next.js App Router route handlers
  // No external backend or json-server required for demo/production deployment.
};

export default nextConfig;
