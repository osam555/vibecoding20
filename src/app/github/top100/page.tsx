import type { Metadata } from "next";
import Link from "next/link";
import { TOP100_UPDATED } from "@/content/top100";
import { Top100Explorer } from "@/components/Top100Explorer";
import { SectionHeader } from "@/components/SectionHeader";
import { PAGE_IMAGES, shareMetadata } from "@/lib/share";

const title = "GitHub Top 100";
const description =
  "바이브코딩·AI 에이전트·개발 도구 관련 저장소 100개를 12개 분류로 나눠, 한 줄 설명과 사용법(설치·시작 방법), 스타 수까지 정리. 분류 탭·검색·스타 정렬 제공";

export const metadata: Metadata = {
  title,
  description,
  ...shareMetadata({ title, description, path: "/github/top100", image: PAGE_IMAGES.top100 }),
};

export default function Top100Page() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <nav className="mb-6 text-sm text-muted">
        <Link href="/github" className="hover:text-foreground">← GitHub</Link>
      </nav>
      <SectionHeader
        scene="github"
        eyebrow="GitHub Top 100"
        title="GitHub Top 100"
        description={`바이브코딩·AI 에이전트·개발 도구 관련 저장소 100개를 12개 분류로 나눴습니다. 순위는 스타 수 기준이고, 확인일은 ${TOP100_UPDATED} (KST)입니다. 선정 기준은 스타 수와 최근 성장, 관련성을 함께 봤고 홍보성 저장소와 단순 목록형(awesome-*)은 제외했습니다.`}
      />
      <Top100Explorer />
    </div>
  );
}
