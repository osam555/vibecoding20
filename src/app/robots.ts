import type { MetadataRoute } from "next";
import { GATED_PATHS } from "@/lib/gate";

const DISALLOW = ["/gate", "/admin", "/api/", ...GATED_PATHS];
// 검색·AI 답변엔진(GEO) 크롤러를 명시적으로 허용해 인용·추천 대상이 되게 한다.
const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      { userAgent: AI_BOTS, allow: "/", disallow: DISALLOW },
    ],
    sitemap: "https://vibecoding20.vercel.app/sitemap.xml",
  };
}
