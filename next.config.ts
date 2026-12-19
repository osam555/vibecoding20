import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  async redirects() {
    return [
      {
        source: "/skills/openbot-agent-manager",
        destination: "/github/openbot-agent-manager",
        permanent: true,
      },
      {
        source: "/skills/folderbot",
        destination: "/github/folderbot",
        permanent: true,
      },
      {
        source: "/repos/github-top100",
        destination: "/github/top100",
        permanent: true,
      },
      ...["agents", "context", "media", "web"].map((part) => ({
        source: `/repos/github-top100-${part}`,
        destination: "/github/top100",
        permanent: true,
      })),
      {
        source: "/github/github-top100",
        destination: "/github/top100",
        permanent: true,
      },
      ...["agents", "context", "media", "web"].map((part) => ({
        source: `/github/github-top100-${part}`,
        destination: "/github/top100",
        permanent: true,
      })),
      {
        source: "/repos",
        destination: "/github",
        permanent: true,
      },
      {
        source: "/repos/:path*",
        destination: "/github/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
