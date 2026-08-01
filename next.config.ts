import type { NextConfig } from "next";

const repoBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/portfolio";

const nextConfig: NextConfig = {
  basePath: repoBasePath,
  assetPrefix: repoBasePath,
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
