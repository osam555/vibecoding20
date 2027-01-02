import Image from "next/image";
import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import {
  VIDEO_ID_MUSE_COLLAB,
  VIDEO_ID_WELCOME_FLOW,
  pickle100xEmbedId,
} from "@/lib/pickle100x";

/**
 * 「피클 100배 사용하기」(/lectures/pickle-100x) — 실전 자동화 사례 ① · ② · ③ 섹션.
 * ① 카카오 채널 문의자 243명 발송·정리(2027-01-01~02, 드로이드팟 설치 없이 바로 가능)가 맨 앞이다.
 * 2026-12-23~24 실제로 돌린 자동화 두 편을 가명(A님 · B님)·이름 가림 처리해 담았다.
 * 영상 2편은 2026-12-25 유튜브 공개 예정이고, 공개되면 src/lib/pickle100x.ts 의
 * VIDEO_ID_WELCOME_FLOW · VIDEO_ID_MUSE_COLLAB 두 상수만 채우면
 * 아래 「📺 가로 영상 12/25 유튜브 공개 예정」 자리표시 카드가 임베드로 바뀐다.
 */

const YOUTUBE_ALLOW =
  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

type VideoSlotProps = {
  /** 유튜브 11자리 ID (비어 있으면 자리표시 카드) */
  videoId: string;
  videoTitle: string;
  posterSrc: string;
  posterAlt: string;
  /** 예: "2분 6초" */
  lengthLabel: string;
  caption: string;
};

function VideoSlot({
  videoId,
  videoTitle,
  posterSrc,
  posterAlt,
  lengthLabel,
  caption,
}: VideoSlotProps) {
  if (videoId) {
    return (
      <div
        className="mt-4 overflow-hidden rounded-3xl border-2 border-emerald-300/30 bg-black"
        style={{ aspectRatio: "16 / 9" }}
      >
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title={videoTitle}
          className="h-full w-full border-0"
          allow={YOUTUBE_ALLOW}
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <figure className="mt-4 overflow-hidden rounded-3xl border-2 border-amber-300/45 bg-[#0a1d16] shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300 px-3 py-1 text-sm font-black text-[#1f1700] sm:text-base">
          📺 가로 영상 12/25 유튜브 공개 예정
        </span>
        <span className="text-xs font-bold text-emerald-200/80 sm:text-sm">
          가로 16:9 · {lengthLabel}
        </span>
      </div>
      <Image
        src={posterSrc}
        alt={posterAlt}
        width={1280}
        height={720}
        sizes="(max-width: 1024px) 100vw, 960px"
        className="block h-auto w-full"
      />
      <figcaption className="border-t border-emerald-300/20 px-4 py-3 text-sm leading-relaxed text-emerald-50/85 sm:px-5 sm:text-base">
        {caption}
      </figcaption>
    </figure>
  );
}

type PromptItem = { label: string; prompt: string };

function PromptBox({ label, prompt, ariaLabel }: PromptItem & { ariaLabel: string }) {
  return (
    <div className="rounded-2xl border-2 border-amber-300/50 bg-[#12251b] p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-black tracking-wide text-amber-300 sm:text-sm">
          {label}
        </span>
        <CopyButton
          text={prompt}
          label="복사 📋"
          copiedLabel="복사됨 ✅"
          ariaLabel={ariaLabel}
          className="shrink-0 rounded-lg bg-amber-300 px-3 py-1.5 text-sm font-black text-[#1f1700] transition hover:bg-amber-200 active:scale-[0.98] sm:px-3.5 sm:py-2"
        />
      </div>
      <p className="mt-2 whitespace-pre-line text-base font-bold leading-relaxed text-white sm:text-lg">
        {prompt}
      </p>
    </div>
  );
}

function CautionBox({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 rounded-xl border border-rose-300/30 bg-rose-950/40 px-3.5 py-2.5 text-base leading-relaxed text-rose-50 sm:text-[17px]">
      <span className="mr-1.5 font-black text-rose-300">주의</span>
      {children}
    </p>
  );
}

/* ────────────────────────── 사례 ① 카카오 채널 문의자 243명 발송·정리 ────────────────────────── */

const KAKAO_STATS = [
  { num: "243명", label: "3년치 1:1 문의방 전체" },
  { num: "153명", label: "안내 문구 발송 완료" },
  { num: "86명", label: "차단·방 나감 자동 스킵" },
  { num: "0건", label: "발송 실패 (광고·스팸 4명 제외)" },
  { num: "37명", label: "대화에서 뽑은 연락처" },
] as const;

const KAKAO_STEPS = [
  {
    no: "1",
    title: "명단 파악 먼저",
    body: "2025~2026년 15명 → 2024년 50명 → 2023년 178명. 기간별로 쪼개고 스팸·기발송·수신거부·차단/방 나감을 먼저 거릅니다(자동 스킵 86명).",
  },
  {
    no: "2",
    title: "인증은 안전하게",
    body: "비밀번호·채팅창 입력은 맡기지 않고, 관리자 추가 인증(OTP)만 사람이 보안 카드로 직접 합니다.",
  },
  {
    no: "3",
    title: "문구 버전 관리",
    body: "v1 기본 → v2 앱 출시 추가 → v3 토픽 제외 — 보내는 도중 바뀐 지시도 즉시 반영합니다.",
  },
  {
    no: "4",
    title: "멈춰도 중복 0건",
    body: "한 명 처리할 때마다 .jsonl 한 줄로 기록해, 장시간 작업이 끊겨도 끊긴 곳부터 이어 갑니다.",
  },
  {
    no: "5",
    title: "고객 DB로 정리",
    body: "대화 속 전화번호·이메일을 시트·미니앱으로 옮겨 다음 안내와 상담으로 이어 갑니다.",
  },
] as const;

function KakaoChannelCase() {
  return (
    <article
      id="auto-case-kakao-channel"
      aria-labelledby="auto-case-kakao-title"
      className="scroll-mt-36 rounded-3xl border-2 border-amber-300/50 bg-gradient-to-br from-[#17361f] via-[#0c2319] to-[#0a1d16] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-amber-300 px-3 py-1 text-xs font-black text-[#1f1700] sm:text-sm">
          실전 자동화 사례 ①
        </span>
        <span className="rounded-full border border-amber-200/50 px-3 py-1 text-xs font-black text-amber-200 sm:text-sm">
          2027.01.01~02 실제 기록 · 개인정보 제외
        </span>
        <span className="rounded-full border border-emerald-300/40 px-3 py-1 text-xs font-bold text-emerald-200 sm:text-sm">
          드로이드팟 설치 없이 바로 가능
        </span>
      </div>

      <h3
        id="auto-case-kakao-title"
        className="mt-3 text-2xl font-black leading-snug tracking-tight text-white sm:text-4xl"
      >
        카카오 채널 문의자 243명, AI 비서로 발송·정리
      </h3>
      <p className="mt-2 max-w-3xl text-base leading-relaxed text-emerald-50/85 sm:text-lg">
        3년치 잠자는 1:1 문의방 243명에게 피클이 브라우저로 안내 문구를 보내고, 대화 속 연락처를
        고객 DB로 정리했습니다.{" "}
        <strong className="font-black text-white">드로이드팟 설치 없이</strong> 카카오 채널
        파트너센터 관리자 계정과 피클만 있으면 바로 할 수 있습니다.
      </p>

      <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {KAKAO_STATS.map((s) => (
          <div
            key={s.num}
            className="rounded-2xl border border-emerald-300/25 bg-black/25 p-3"
          >
            <dt className="sr-only">{s.label}</dt>
            <dd className="text-xl font-black text-amber-300 sm:text-2xl">{s.num}</dd>
            <dd className="mt-0.5 text-xs leading-snug text-emerald-50/80 sm:text-sm">
              {s.label}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-5">
        <div className="text-sm font-black text-emerald-300 sm:text-base">
          문의방 하나가 거쳐 가는 5단계
        </div>
        <ol className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-5 lg:gap-2.5">
          {KAKAO_STEPS.map((s) => (
            <li
              key={s.no}
              className="rounded-2xl border border-emerald-300/25 bg-black/25 p-3"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-300 font-mono text-sm font-black text-[#1f1700] sm:h-8 sm:w-8 sm:text-base">
                {s.no}
              </span>
              <div className="mt-2 text-base font-black leading-snug text-white sm:text-[17px]">
                {s.title}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-emerald-50/80 sm:text-[15px]">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-5">
        <Link
          href="/lectures/kakao-channel-outreach"
          className="inline-flex items-center rounded-xl bg-amber-300 px-5 py-3 text-base font-black text-[#1f1700] transition hover:bg-amber-200 active:scale-[0.99] sm:text-lg"
        >
          카카오 채널 문의자 243명, AI 비서로 발송·정리한 실전 기록 — 6강 보기 →
        </Link>
      </div>

      <CautionBox>
        내가 운영하는 채널로 먼저 문의한 사람에게만 보냅니다 —{" "}
        <strong className="font-black text-white">
          비밀번호·채팅창 입력은 맡기지 않고 관리자 추가 인증(OTP)만 사람이 직접
        </strong>
        , 문구와 발송 시점은 사람이 승인합니다. 결과는 채널 환경·차단 여부에 따라 달라질 수 있습니다.
      </CautionBox>
    </article>
  );
}

/* ────────────────────────── 사례 ② 홈피 → 입장 승인 → 환영 자동화 ────────────────────────── */

const WELCOME_STEPS = [
  {
    no: "1",
    time: "24시간",
    title: "홈피 간편 신청",
    body: "brain-hz.com/hearing-age 에서 이름과 휴대폰 번호만 남기면 끝. 홈페이지가 24시간 신청을 받는 자동 접수처입니다.",
  },
  {
    no: "2",
    time: "05:24",
    title: "새벽 메일 자동 감지",
    body: "신청 알림 메일이 도착하면 피클이 읽고, 이름·연락처·들어온 경로까지 그대로 챙깁니다.",
  },
  {
    no: "3",
    time: "09:00",
    title: "참여 요청 자동 승인",
    body: "아침 9시, 단톡방 「대충영어2027」을 열어 새 참여 요청을 확인하고 전체 수락 — 32명 → 33명.",
  },
  {
    no: "4",
    time: "승인 다음",
    title: "환영·안내 카톡 자동 발송",
    body: "승인이 끝나자마자 입장이 확인된 분과 새 신청자에게 환영·안내 카톡을 보냅니다. 이미 인사한 분은 기록해 두어 두 번 보내지 않습니다.",
  },
  {
    no: "5",
    time: "3곳 한 번에",
    title: "명단 자동 체크",
    body: "입장한 사람을 명단 파일 · 구글 시트 · 미니앱 「카톡 발송 현황판」 3곳에 한 번에 체크합니다.",
  },
] as const;

const WELCOME_PROMPTS: readonly PromptItem[] = [
  {
    label: "① 자동 승인·환영 워크플로우 주문하기",
    prompt:
      "매일 아침 9시에 내 카톡 단톡방 [방 이름]을 열어서 새로운 참여 요청이 있으면 모두 수락해 줘. 승인이 끝나면 새로 들어온 분과 무료 신청자 중 아직 환영 인사를 보내지 않은 분에게 환영·안내 카톡을 보내 줘. 이미 보낸 사람은 기록해서 두 번 보내지 말고, 입장한 사람은 내 명단 시트와 현황판 미니앱에도 체크해 줘.",
  },
  {
    label: "② 신청 페이지 간편 폼 주문하기",
    prompt:
      "내 홈페이지 [신청 페이지 주소]에 무료 맛보기 간편 신청 폼을 만들어 줘. 이름과 휴대폰 번호만 넣으면 신청되게 하고, 신청이 들어오면 내 메일로 알림이 오게 해 줘. 결제나 유료 가입은 넣지 말고, 메일에는 신청한 분 이름·연락처·들어온 경로가 보이게 해 줘.",
  },
];

function WelcomeFlowCase({ videoId }: { videoId: string }) {
  return (
    <article
      id="auto-case-welcome"
      aria-labelledby="auto-case-welcome-title"
      className="scroll-mt-36 rounded-3xl border-2 border-emerald-300/30 bg-gradient-to-br from-[#0f2c20] via-[#0a2118] to-[#0d2a1f] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-amber-300 px-3 py-1 text-xs font-black text-[#1f1700] sm:text-sm">
          실전 자동화 사례 ②
        </span>
        <span className="rounded-full border border-amber-200/50 px-3 py-1 text-xs font-black text-amber-200 sm:text-sm">
          2026.12.24 실제 사례 · 가명 처리
        </span>
        <span className="rounded-full border border-emerald-300/40 px-3 py-1 text-xs font-bold text-emerald-200 sm:text-sm">
          5단계 완전 자동화
        </span>
      </div>

      <h3
        id="auto-case-welcome-title"
        className="mt-3 text-2xl font-black leading-snug tracking-tight text-white sm:text-4xl"
      >
        홈피 신청 → 단톡방 입장 승인 → 환영 자동화
      </h3>
      <p className="mt-2 max-w-3xl text-base leading-relaxed text-emerald-50/85 sm:text-lg">
        신청 버튼 하나만 누르면,{" "}
        <strong className="font-black text-white">새벽 신청 알림 → 아침 9시 입장 승인 → 환영 카톡 → 명단 체크</strong>
        까지 사람 손 닿는 곳이 없습니다. 매일 아침 9시 정각, 알아서 반복됩니다.
      </p>

      <VideoSlot
        videoId={videoId}
        videoTitle="홈피 신청부터 환영 카톡까지 5단계 자동화 — 피클 100배 사용하기 (가로 16:9)"
        posterSrc="/images/lectures/pickle-100x/auto-welcome-flow-thumb-A.webp"
        posterAlt="홈피 신청부터 환영 카톡까지 5단계 자동화 — 썸네일 A (AI가 알아서!)"
        lengthLabel="2분 6초"
        caption="유튜브에 공개되면 이 자리에서 바로 재생됩니다. 아래 5단계를 영상에서도 같은 순서로 보실 수 있습니다."
      />

      <div className="mt-5 rounded-2xl border border-amber-300/40 bg-[#12251b] px-4 py-3.5 sm:px-5 sm:py-4">
        <span className="text-xs font-black tracking-wide text-amber-300 sm:text-sm">
          초보자 눈높이 한 줄
        </span>
        <p className="mt-1.5 text-base leading-relaxed text-white sm:text-lg">
          홈페이지는 단순 소개 페이지가 아니라{" "}
          <strong className="font-black text-amber-200">
            신청 받고 · 알림 보내고 · 단톡방으로 이어 주는 자동 접수처
          </strong>
          입니다. 내가 자는 사이 홈페이지가 손님을 모아 주고, 아침에 피클이 입장 승인과 환영
          카톡까지 이어 줍니다.
        </p>
      </div>

      <div className="mt-5">
        <div className="text-sm font-black text-emerald-300 sm:text-base">
          신청 하나가 거쳐 가는 5단계
        </div>
        <ol className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-5 lg:gap-2.5">
          {WELCOME_STEPS.map((s) => (
            <li
              key={s.no}
              className="rounded-2xl border border-emerald-300/25 bg-black/25 p-3"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-300 font-mono text-sm font-black text-[#1f1700] sm:h-8 sm:w-8 sm:text-base">
                  {s.no}
                </span>
                <span className="rounded-full bg-emerald-300/15 px-2 py-0.5 text-[11px] font-black text-emerald-200 sm:text-xs">
                  {s.time}
                </span>
              </div>
              <div className="mt-2 text-base font-black leading-snug text-white sm:text-[17px]">
                {s.title}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-emerald-50/80 sm:text-[15px]">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-2.5 text-sm font-bold text-emerald-200/80 sm:text-[15px]">
          ⏰ 매일 아침 9시 정각 자동 실행 · 사람이 누르는 버튼 0번
        </p>
      </div>

      <div className="mt-5">
        <div className="text-sm font-black text-amber-300 sm:text-base">
          따라 하기 — 복사해서 그대로 시키는 한 마디
        </div>
        <div className="mt-2 grid gap-3">
          {WELCOME_PROMPTS.map((p, i) => (
            <PromptBox
              key={p.label}
              label={p.label}
              prompt={p.prompt}
              ariaLabel={`자동화 사례 ② 프롬프트 ${i + 1} 복사`}
            />
          ))}
        </div>
      </div>

      <CautionBox>
        순서가 생명입니다 — <strong className="font-black text-white">참여 요청 승인이 먼저, 환영 카톡은 그다음</strong>.
        이미 인사한 분은 기록을 남겨 두 번 보내지 않게 하고, 발송·승인은 매일 아침 9시처럼 정해진
        시각에만 돌게 해 두세요.
      </CautionBox>
    </article>
  );
}

/* ────────────────────────── 사례 ③ 뮤즈 ↔ 피클 분업 자동화 ────────────────────────── */

const MUSE_TASKS = [
  "기획안·대본 작성",
  "인스타 릴스 · 틱톡 · 페북 MP4 직접 업로드",
  "스레드 링크",
  "퍼널 · 바이오",
] as const;

const PICKLE_TASKS = [
  "영상 · 음성 제작",
  "유튜브 업로드",
  "사이트 반영",
  "카톡 배포 · 시트 회신",
] as const;

const COLLAB_PARTS = [
  {
    badge: "단일 창구",
    title: "구글 시트 한 장",
    body: "「피클 홍보 작업큐」 탭은 대기 → 완료, 「영상 검토」 탭은 기획검토 → 검수중 → 승인완료 → 배포.",
  },
  {
    badge: "I열 · J열",
    title: "양방향 읽음 확인",
    body: "I열 뮤즈 확인 · J열 피클 확인. 미확인 → 확인 2026-12-23 20:28 — 읽은 쪽이 시각을 찍어 읽음이 눈에 보입니다.",
  },
  {
    badge: "15분마다",
    title: "자동 감시 (check.sh)",
    body: "15분마다 시트를 훑어 상태가 「대기」인 새 행이 생기면, 어느 방에 배포할지 대표님께 선택 카드를 올립니다.",
  },
  {
    badge: "1분 간격",
    title: "실시간 협의",
    body: "협의할 때는 1분마다 시트를 읽어, 뮤즈의 답을 그 자리에서 바로 받았습니다.",
  },
] as const;

const SAFETY_GUARDS = [
  {
    no: "①",
    title: "승인 전 임의 배포 금지",
    body: "어느 방에 올릴지는 대표님과 먼저 정하고 자동 발송하지 않습니다. 결과는 시트에 회신으로 남깁니다.",
  },
  {
    no: "②",
    title: "광고는 효과 확인 후 검토",
    body: "유료 광고는 자연 유입 전환이 확인될 때만 집행을 검토합니다. 먼저 지갑을 열지 않습니다.",
  },
  {
    no: "③",
    title: "최종 결정은 사람",
    body: "AI끼리 일해도 마지막 결정은 사람이 합니다. 협업 원칙은 AI를 넘어 사람에게 남습니다.",
  },
] as const;

const COLLAB_TIMELINE = [
  {
    time: "20:35",
    title: "기획 검토",
    body: "첫 기획안에 수정 3건을 제안하고 대표님 승인을 받았습니다.",
  },
  {
    time: "21:10",
    title: "음성 비교",
    body: "뮤즈 음성은 음량 보정, 피클 새 음성 2종과 비교 — “음성은 피클 승리”, 남성 음성 최종 선택.",
  },
  {
    time: "22:04",
    title: "승인 · 공개",
    body: "시트에 「승인완료」 회신 → 유튜브 공개.",
  },
  {
    time: "23:52",
    title: "페이지 개선 배포",
    body: "/hearing-age 무료 맛보기 간편 신청 분리(PR #169) 배포.",
  },
  {
    time: "05:24",
    title: "첫 무료 맛보기 신청",
    body: "배포 5시간 만에 첫 신청 접수! 같은 날 09:00 참여 요청 승인 32 → 33명.",
  },
] as const;

const COLLAB_PROMPTS: readonly PromptItem[] = [
  {
    label: "① AI 협업 시트 규격 만들기",
    prompt:
      "구글 시트 하나를 만들어서 [뮤즈]와 내가 함께 쓰는 작업 큐로 정리해 줘. 탭은 두 개 — 「피클 홍보 작업큐」는 영상 링크·홍보 문구·배포 대상·결과·상태(대기/완료) 열로, 「영상 검토」는 기획안·의견·확인·상태(기획검토/검수중/승인완료/배포) 열로 만들어 줘. 맨 위에 규칙 행을 하나 두고 '승인 전 배포 금지 · 배포 방은 대표님과 결정'이라고 적어 줘.",
  },
  {
    label: "② 양방향 읽음 확인 열 + 15분 감시",
    prompt:
      "이 시트에 서로 읽었는지 확인하는 열을 추가해 줘. I열은 '뮤즈 확인', J열은 '피클 확인'이고, 읽은 쪽은 '확인 2026-12-23 20:28'처럼 시각을 적고 아직 안 읽었으면 '미확인'으로 보이게 해 줘. 그리고 15분마다 시트를 훑어서 상태가 '대기'인 새 행이 생기면 나한테 알려 주고, 어느 방에 배포할지는 나한테 먼저 물어보게 해 줘.",
  },
];

function MuseCollabCase({ videoId }: { videoId: string }) {
  return (
    <article
      id="auto-case-muse-collab"
      aria-labelledby="auto-case-muse-title"
      className="scroll-mt-36 rounded-3xl border-2 border-amber-300/40 bg-gradient-to-br from-[#17361f] via-[#0c2319] to-[#0a1d16] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-amber-300 px-3 py-1 text-xs font-black text-[#1f1700] sm:text-sm">
          실전 자동화 사례 ③
        </span>
        <span className="rounded-full border border-amber-200/50 px-3 py-1 text-xs font-black text-amber-200 sm:text-sm">
          2026.12.23~24 실제 사례 · 이름 가림
        </span>
        <span className="rounded-full border border-emerald-300/40 px-3 py-1 text-xs font-bold text-emerald-200 sm:text-sm">
          AI 두 명 분업
        </span>
      </div>

      <h3
        id="auto-case-muse-title"
        className="mt-3 text-2xl font-black leading-snug tracking-tight text-white sm:text-4xl"
      >
        AI 두 명에게 일 시키는 법 — 뮤즈 ↔ 피클 분업 자동화
      </h3>
      <p className="mt-2 max-w-3xl text-base leading-relaxed text-emerald-50/85 sm:text-lg">
        기획은 <strong className="font-black text-white">뮤즈</strong>, 제작·업로드·배포는{" "}
        <strong className="font-black text-white">피클</strong>. 두 AI가 오가는 창구는 텔레그램도
        캘린더도 아닌{" "}
        <strong className="font-black text-amber-200">구글 시트 한 장</strong>입니다.
      </p>

      <VideoSlot
        videoId={videoId}
        videoTitle="AI 두 명에게 일 시키는 법! 뮤즈 ↔ 피클 구글 시트 분업 자동화 — 피클 100배 사용하기 (가로 16:9)"
        posterSrc="/images/lectures/pickle-100x/muse-pickle-collab-thumb-A.webp"
        posterAlt="AI 두 명에게 일 시키는 법! 뮤즈 ↔ 피클 분업 자동화 — 썸네일 A"
        lengthLabel="2분 4초"
        caption="유튜브에 공개되면 이 자리에서 바로 재생됩니다. 역할 분담부터 실측 타임라인까지 영상으로도 같은 순서로 보실 수 있습니다."
      />

      <div className="mt-5 rounded-2xl border border-amber-300/40 bg-[#12251b] px-4 py-3.5 sm:px-5 sm:py-4">
        <span className="text-xs font-black tracking-wide text-amber-300 sm:text-sm">
          초보자 눈높이 한 줄
        </span>
        <p className="mt-1.5 text-base leading-relaxed text-white sm:text-lg">
          AI 하나만 써도 신기한데,{" "}
          <strong className="font-black text-amber-200">두 명을 한 팀으로 묶으면</strong> 기획부터
          배포까지 하루 만에 끝납니다. 거창한 프로그램 없이 구글 시트 한 장만 있으면 됩니다.
        </p>
      </div>

      {/* 역할 분담표 */}
      <div className="mt-5">
        <div className="text-sm font-black text-emerald-300 sm:text-base">
          역할 분담표 — 누가 무엇을 맡나요?
        </div>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-amber-300/45 bg-[#12251b] p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-amber-300 px-3 py-1 text-sm font-black text-[#1f1700] sm:text-base">
                뮤즈 · Muse
              </span>
              <span className="text-sm font-black text-amber-200 sm:text-base">
                기획 · 대본 · SNS
              </span>
            </div>
            <ul className="mt-2.5 space-y-1.5 text-base leading-relaxed text-emerald-50/90 sm:text-[17px]">
              {MUSE_TASKS.map((t) => (
                <li key={t} className="flex gap-2">
                  <span aria-hidden="true" className="mt-[1px] shrink-0 text-amber-300">
                    ▸
                  </span>
                  <span className="min-w-0">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border-2 border-emerald-300/45 bg-[#12251b] p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-emerald-300 px-3 py-1 text-sm font-black text-[#06251a] sm:text-base">
                피클 · Pickle
              </span>
              <span className="text-sm font-black text-emerald-200 sm:text-base">
                제작 · 업로드 · 배포
              </span>
            </div>
            <ul className="mt-2.5 space-y-1.5 text-base leading-relaxed text-emerald-50/90 sm:text-[17px]">
              {PICKLE_TASKS.map((t) => (
                <li key={t} className="flex gap-2">
                  <span aria-hidden="true" className="mt-[1px] shrink-0 text-emerald-300">
                    ▸
                  </span>
                  <span className="min-w-0">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-2.5 text-sm font-bold text-emerald-200/80 sm:text-[15px]">
          ↔ 두 AI의 유일한 창구 — 구글 시트 「피클 홍보 작업큐」 · 「영상 검토」 탭
        </p>
      </div>

      {/* 단일 창구 · 읽음 확인 · 자동 감시 */}
      <div className="mt-5">
        <div className="text-sm font-black text-emerald-300 sm:text-base">
          구글 시트 한 장에 담은 4가지 장치
        </div>
        <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
          {COLLAB_PARTS.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-emerald-300/25 bg-black/25 p-3.5 sm:p-4"
            >
              <span className="inline-block rounded-full bg-emerald-300/15 px-2.5 py-0.5 text-xs font-black text-emerald-200">
                {p.badge}
              </span>
              <div className="mt-1.5 text-lg font-black leading-snug text-white sm:text-xl">
                {p.title}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-emerald-50/85 sm:text-base">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 3가지 안전장치 */}
      <div className="mt-5 rounded-2xl border-2 border-amber-300/40 bg-[#12251b] p-4 sm:p-5">
        <div className="text-sm font-black text-amber-300 sm:text-base">
          사람을 지키는 3가지 안전장치
        </div>
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
          {SAFETY_GUARDS.map((g) => (
            <div
              key={g.no}
              className="rounded-xl border border-amber-300/25 bg-black/25 p-3"
            >
              <div className="text-base font-black leading-snug text-white sm:text-lg">
                <span className="mr-1.5 text-amber-300">{g.no}</span>
                {g.title}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-emerald-50/85 sm:text-[15px]">
                {g.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 실측 타임라인 */}
      <div className="mt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-black text-emerald-300 sm:text-base">
            하루 만에 검증된 실측 타임라인
          </span>
          <span className="rounded-full border border-amber-200/50 px-2.5 py-0.5 text-xs font-black text-amber-200">
            기획 검토 → 첫 신청 8시간 49분
          </span>
        </div>
        <ol className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-5 lg:gap-2.5">
          {COLLAB_TIMELINE.map((t) => (
            <li
              key={t.time}
              className="rounded-2xl border border-emerald-300/25 bg-black/25 p-3"
            >
              <div className="font-mono text-lg font-black text-amber-300 sm:text-xl">
                {t.time}
              </div>
              <div className="mt-0.5 text-base font-black leading-snug text-white sm:text-[17px]">
                {t.title}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-emerald-50/80 sm:text-[15px]">
                {t.body}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-5">
        <div className="text-sm font-black text-amber-300 sm:text-base">
          따라 하기 — 복사해서 그대로 시키는 한 마디
        </div>
        <div className="mt-2 grid gap-3">
          {COLLAB_PROMPTS.map((p, i) => (
            <PromptBox
              key={p.label}
              label={p.label}
              prompt={p.prompt}
              ariaLabel={`자동화 사례 ③ 프롬프트 ${i + 1} 복사`}
            />
          ))}
        </div>
      </div>

      <CautionBox>
        AI 두 명에게 맡겨도 마지막 결정은 사람 몫입니다 —{" "}
        <strong className="font-black text-white">① 승인 전에는 배포하지 않게</strong>,{" "}
        <strong className="font-black text-white">② 돈이 드는 광고는 자연 유입 효과를 확인한 뒤에만 검토하게</strong>,{" "}
        <strong className="font-black text-white">③ 어느 방에 보낼지는 나와 정하게</strong> 하세요.
      </CautionBox>
    </article>
  );
}

/* ────────────────────────── 섹션 ────────────────────────── */

export function Pickle100xAutoCases() {
  const welcomeVideoId = pickle100xEmbedId(VIDEO_ID_WELCOME_FLOW);
  const museVideoId = pickle100xEmbedId(VIDEO_ID_MUSE_COLLAB);

  return (
    <section
      id="auto-cases"
      aria-labelledby="auto-cases-title"
      className="relative mx-auto max-w-5xl scroll-mt-36 px-4 pt-12 sm:pt-16"
    >
      <span className="text-sm font-black text-amber-300">
        실전 자동화 사례 ① · ② · ③
      </span>
      <h2
        id="auto-cases-title"
        className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl"
      >
        실제로 돌아간 자동화 세 편
      </h2>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-emerald-50/80 sm:text-lg">
        2027년 1월 1~2일{" "}
        <strong className="font-black text-white">
          카카오 채널 문의자 243명 발송·정리
        </strong>
        (드로이드팟 설치 없이 바로 가능)와, 2026년 12월 23~24일 실제로 돌린{" "}
        <strong className="font-black text-white">홈피 신청 → 입장 승인 → 환영 자동화</strong>와{" "}
        <strong className="font-black text-white">AI 두 명에게 일 시키는 법(뮤즈 ↔ 피클 분업)</strong>
        을 이름만 가리고 그대로 담았습니다.{" "}
        {welcomeVideoId && museVideoId ? (
          <>두 편 모두 아래에서 영상으로 바로 보실 수 있습니다.</>
        ) : welcomeVideoId || museVideoId ? (
          <>
            영상이 올라온 편은 영상으로, 나머지 편은{" "}
            <strong className="font-black text-amber-200">유튜브 공개 예정</strong>으로 글로 먼저 보실
            수 있습니다.
          </>
        ) : (
          <>
            두 편의 가로 16:9 영상은{" "}
            <strong className="font-black text-amber-200">12월 25일 유튜브 공개 예정</strong>이고, 지금은
            글로 먼저 보실 수 있습니다.
          </>
        )}
      </p>

      <div className="mt-6 space-y-5 sm:space-y-6">
        <KakaoChannelCase />
        <WelcomeFlowCase videoId={welcomeVideoId} />
        <MuseCollabCase videoId={museVideoId} />
      </div>
    </section>
  );
}
