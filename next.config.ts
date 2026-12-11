
import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: isGitHubPages ? "export" : undefined,
  basePath: isGitHubPages ? "/AGROTAV1" : undefined,
  trailingSlash: isGitHubPages,
  images: {
    unoptimized: isGitHubPages,
  },
  cacheComponents: !isGitHubPages,
  partialPrefetching: !isGitHubPages,
  allowedDevOrigins: ["192.168.18.29"],
};

export default nextConfig;
