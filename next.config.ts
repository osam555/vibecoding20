import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  images: {
    // public/cases/k-feat/og.svg 같은 자체 SVG 썸네일을 next/image로 쓰기 위해 허용한다.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
      { protocol: "https", hostname: "24hrs-site.vercel.app", pathname: "/images/**" },
      { protocol: "https", hostname: "www.punolchi.com", pathname: "/gallery/**" },
      { protocol: "https", hostname: "pmi-korea-leader-club.vercel.app", pathname: "/products/**" },
      { protocol: "https", hostname: "uforia-plus-renewal.vercel.app", pathname: "/og-light-v2.jpg" },
      { protocol: "https", hostname: "raw.githubusercontent.com", pathname: "/iart-ai/**/showcase.gif" },
      { protocol: "https", hostname: "firebasestorage.googleapis.com", pathname: "/v0/b/makeupforl.firebasestorage.app/o/**" },
      { protocol: "https", hostname: "ogamwellness.vercel.app", pathname: "/hero.jpg" },
      { protocol: "https", hostname: "brain-hz.com", pathname: "/images/**" },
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
      // 삭제한 '홈페이지 만들기' 강좌의 옛 주소는 남은 홈페이지 강좌로 보낸다.
      {
        source: "/lectures/homepage",
        destination: "/lectures/agent-homepage",
        permanent: true,
      },
      {
        source: "/lectures/homepage/:path*",
        destination: "/lectures/agent-homepage",
        permanent: true,
      },
      {
        source: "/cases",
        destination: "/homepage",
        permanent: true,
      },
      // 주의: "/cases/:path*"로 넓히면 public/cases/<slug>/og.png 같은
      // 썸네일 이미지까지 /homepage/...로 리다이렉트돼 깨진다.
      // 옛 사례 페이지 주소(슬러그)만 정확히 리다이렉트한다.
      // 새 사례를 추가하면 여기에 슬러그를 함께 넣는다.
      ...[
        "youngliving",
        "uforia-plus",
        "punolchi",
        "pmi-korea-leader-club",
        "24hrs",
        "makeupforl",
        "k-feat",
      ].map((slug) => ({
        source: `/cases/${slug}`,
        destination: `/homepage/${slug}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
