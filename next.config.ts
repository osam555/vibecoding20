import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
      { protocol: "https", hostname: "24hrs-site.vercel.app", pathname: "/images/**" },
      { protocol: "https", hostname: "www.punolchi.com", pathname: "/gallery/**" },
      { protocol: "https", hostname: "pmi-korea-leader-club.vercel.app", pathname: "/products/**" },
      { protocol: "https", hostname: "uforia-plus-renewal.vercel.app", pathname: "/og-light-v2.jpg" },
      { protocol: "https", hostname: "raw.githubusercontent.com", pathname: "/iart-ai/**/showcase.gif" },
      { protocol: "https", hostname: "firebasestorage.googleapis.com", pathname: "/v0/b/makeupforl.firebasestorage.app/o/**" },
    ],
  },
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
      {
        source: "/cases",
        destination: "/homepage",
        permanent: true,
      },
      {
        source: "/cases/:path*",
        destination: "/homepage/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
