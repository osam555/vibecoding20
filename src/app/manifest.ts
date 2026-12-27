import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "대충영어 코딩스쿨",
    short_name: "대충코딩",
    description:
      "대충영어 코딩스쿨(대충코딩) — 코딩을 몰라도 바이브코딩으로 AI 에이전트와 함께 홈페이지·앱·카톡 자동화를 만드는 실전 강좌",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#fbfaf7",
    theme_color: "#2f8f5b",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
