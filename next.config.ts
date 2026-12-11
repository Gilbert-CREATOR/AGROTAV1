import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isGitHubPages ? "/AGROTAV1" : "",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: ["192.168.18.29"],
};

export default nextConfig;