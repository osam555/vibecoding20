/**
 * 논문영상 시리즈 플로팅 미니 카드 · 모달 팝업 설정 (관리 지점 1곳).
 *
 * ── 1~9편 순차 교체 방법 ──────────────────────────────────────────────
 * 새 편이 대표 영상이 되면 아래 `PAPER_VIDEO_POPUP` 의
 *   videoId · title · hook · excludedPaths (그 영상이 이미 임베드된 강의 경로)
 * 만 바꾸면 된다. 썸네일(youtubeThumbnailUrl)과 임베드 주소(youtubeEmbedUrl)는
 * videoId 에서 자동으로 만들어 진다. 잠시 멈추려면 `enabled: false`.
 *
 * ── 전환 추적 ─────────────────────────────────────────────────────────
 * CTA 링크에는 `ref=paper-popup-vc` 가 붙는다(코딩스쿨 → brain-hz 유입 구분).
 * 팝업 자체 이벤트(노출·열기·CTA 클릭·닫기)는 기존 Vercel Web Analytics 의
 * `track` 으로만 보내고 Meta 픽셀(fbq) 등 광고 표준 이벤트에는 섞지 않는다.
 */

export type PaperVideoPopupCta = {
  /** 버튼에 보이는 글자 */
  label: string;
  /** 새 탭으로 여는 주소 */
  href: string;
};

export type PaperVideoPopupSlide = {
  /** 이름표 (예: 논문 1편) */
  label: string;
  title: string;
  hook: string;
  videoId: string;
  lessonHref: string;
};

export type PaperVideoPopupConfig = {
  /** false 로 바꾸면 사이트 전체에서 미니 카드와 모달이 모두 사라진다. */
  enabled: boolean;
  /** 미니 카드·모달 상단의 작은 이름표 */
  badge: string;
  /** 모달 제목 (유튜브 영상 제목) */
  title: string;
  /** 미니 카드에 보여 주는 한 줄 훅 */
  hook: string;
  /** 유튜브 11자리 영상 ID (첫 슬라이드 = 대표 영상) */
  videoId: string;
  /** 좌우 슬라이드로 볼 수 있는 전체 목록 (대표 롱폼 + 논문 1~9편) */
  slides: readonly PaperVideoPopupSlide[];
  /** 모달 보조 링크: 시리즈 전체 목록 */
  seriesHref: string;
  seriesLabel: string;
  /** 모달 하단 전환 CTA 2개 (첫째가 주 버튼) */
  ctas: readonly [PaperVideoPopupCta, PaperVideoPopupCta];
  /** 모달 안에 작게 붙이는 균형 고지 1줄 */
  disclaimer: string;
  /** "오늘 하루 안 보기" 만료 시각을 담는 localStorage 키 */
  storageKey: string;
  /**
   * 이 경로와 그 하위 경로에서는 미니 카드를 띄우지 않는다.
   * 해당 강의 본문에 같은 영상이 이미 임베드된 경우(이중 노출 방지)와
   * 운영 화면(`/admin`)을 적는다.
   */
  excludedPaths: readonly string[];
  /** 유튜브 썸네일을 불러오지 못했을 때 대신 보여 주는 이미지 */
  fallbackThumbnail: string;
};

export const PAPER_VIDEO_POPUP: PaperVideoPopupConfig = {
  enabled: true,
  badge: "소리·뇌 연구 논문 시리즈",
  title: "MP3를 들려주자 1초 만에 찡그린 태아 — 귀는 몰라도 뇌는 안다",
  hook: "MP3를 들려주자 1초 만에 찡그린 태아",
  videoId: "w1GwCW-lob4",
  slides: [
    { label: "대표 롱폼", title: "MP3를 들려주자 1초 만에 찡그린 태아 — 귀는 몰라도 뇌는 안다", hook: "MP3를 들려주자 1초 만에 찡그린 태아", videoId: "w1GwCW-lob4", lessonHref: "/lectures/sound-brain-papers/lesson-10" },
    { label: "논문 1편", title: "안 들리는 고음이 뇌를 편안하게 했다 — 하이퍼소닉 효과", hook: "안 들리는 고음이 뇌를 편안하게 했다", videoId: "baVxMtAYoKk", lessonHref: "/lectures/sound-brain-papers/lesson-01" },
    { label: "논문 2편", title: "본인은 몰라도 뇌는 알아챘다 — 하이레졸루션 뇌파", hook: "본인은 몰라도 뇌는 알아챘다", videoId: "nEsNU916xQI", lessonHref: "/lectures/sound-brain-papers/lesson-02" },
    { label: "논문 3편", title: "온전한 소리에 몸이 반응한다 — 자율신경", hook: "온전한 소리에 몸이 반응한다", videoId: "9ZvWsPfU8Gs", lessonHref: "/lectures/sound-brain-papers/lesson-03" },
    { label: "논문 4편", title: "같은 노래라도 뇌는 다르게 받는다 — MP3 뇌파", hook: "같은 노래라도 뇌는 다르게 받는다", videoId: "olx2VBcgTTY", lessonHref: "/lectures/sound-brain-papers/lesson-04" },
    { label: "논문 5편", title: "차이는 작지만 분명히 있었다 — 구별 가능 메타분석", hook: "차이는 작지만 분명히 있었다", videoId: "VBlHFR0FRQQ", lessonHref: "/lectures/sound-brain-papers/lesson-05" },
    { label: "논문 6편", title: "이 연구에서는 차이를 찾지 못했다 — 청각 감각기억", hook: "이 연구에서는 차이를 찾지 못했다", videoId: "sHXlsG_P8QM", lessonHref: "/lectures/sound-brain-papers/lesson-06" },
    { label: "논문 7편", title: "다 알아들어도 뇌는 더 일한다 — 동공과 듣기 노력", hook: "다 알아들어도 뇌는 더 일한다", videoId: "6lIRFMg3UgU", lessonHref: "/lectures/sound-brain-papers/lesson-07" },
    { label: "논문 8편", title: "듣는 힘이 줄면 외우는 힘이 남는다 — 기억", hook: "듣는 힘이 줄면 외우는 힘이 남는다", videoId: "ppISa96mgIk", lessonHref: "/lectures/sound-brain-papers/lesson-08" },
    { label: "논문 9편", title: "소리가 나쁘면 대답이 늦어진다 — 반응 속도", hook: "소리가 나쁘면 대답이 늦어진다", videoId: "DrvVavh9A2I", lessonHref: "/lectures/sound-brain-papers/lesson-09" },
  ],
  seriesHref: "/lectures/sound-brain-papers",
  seriesLabel: "논문 9선 전체 보기",
  ctas: [
    {
      label: "1분 청각나이 맛보기",
      href: "https://brain-hz.com/hearing-age?ref=paper-popup-vc",
    },
    {
      label: "작심 3개월 신청",
      href: "https://brain-hz.com/jaksim?ref=paper-popup-vc",
    },
  ],
  disclaimer: "손실 압축음이 해롭다는 의학 증거는 아직 없습니다.",
  storageKey: "vc20-paper-popup-dismissed-until",
  excludedPaths: [
    // 10강 본문에 같은 영상이 이미 임베드되어 있어, 팝업과 이중으로 띄우지 않는다.
    "/lectures/sound-brain-papers/lesson-10",
    // 운영·관리 화면에는 띄우지 않는다.
    "/admin",
  ],
  fallbackThumbnail: "/share/sound-brain-papers-thumb-20261231.png",
};

/** 슬라이드 번호를 양끝에서 반대편으로 감싼다 (마지막에서 다음 → 처음). */
export function wrapSlideIndex(index: number, count: number): number {
  if (count <= 0) return 0;
  return ((index % count) + count) % count;
}

/** 모달에서 자동 재생하는 유튜브 임베드 주소 (예: .../embed/w1GwCW-lob4?autoplay=1&rel=0) */
export function youtubeEmbedUrl(videoId: string = PAPER_VIDEO_POPUP.videoId): string {
  return `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
}

/** videoId 로 유튜브 썸네일 주소를 만든다 (480×360, 16:9로 가운데를 잘라 쓴다). */
export function youtubeThumbnailUrl(videoId: string = PAPER_VIDEO_POPUP.videoId): string {
  return `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`;
}

export const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
export const DAY_MS = 24 * 60 * 60 * 1000;

/** 한국 시각 기준 '오늘' 날짜 문자열 (YYYY-MM-DD) */
export function kstDateString(now: number): string {
  return new Date(now + KST_OFFSET_MS).toISOString().slice(0, 10);
}

/** 한국 시각 기준 다음 날 자정(00:00)의 epoch ms — "오늘 하루 안 보기" 만료 시각 */
export function nextKstMidnight(now: number): number {
  return (Math.floor((now + KST_OFFSET_MS) / DAY_MS) + 1) * DAY_MS - KST_OFFSET_MS;
}

/** localStorage(`vc20-paper-popup-dismissed-until`)에 저장하는 값 */
export type PaperPopupDismissal = {
  /** 저장한 날짜 (YYYY-MM-DD, 한국 시각) */
  date: string;
  /** 이 시각(epoch ms)까지 미니 카드를 다시 띄우지 않는다 */
  expiresAt: number;
};

export function createDismissal(now: number): PaperPopupDismissal {
  return { date: kstDateString(now), expiresAt: nextKstMidnight(now) };
}

export function serializeDismissal(dismissal: PaperPopupDismissal): string {
  return JSON.stringify(dismissal);
}

/**
 * 저장 값이 아직 유효한("오늘 하루 안 보기") 상태인지 판정한다.
 * JSON({ date, expiresAt }) 형식과, 혹시 남아 있을 숫자(epoch ms) 문자열도 함께 읽는다.
 * 망가진 값이나 지난 값은 false(다시 보여 준다).
 */
export function isDismissed(raw: string | null | undefined, now: number): boolean {
  if (!raw) return false;
  try {
    const parsed = JSON.parse(raw) as Partial<PaperPopupDismissal> | number;
    if (typeof parsed === "number") return Number.isFinite(parsed) && now < parsed;
    if (
      parsed &&
      typeof parsed.expiresAt === "number" &&
      Number.isFinite(parsed.expiresAt)
    ) {
      return now < parsed.expiresAt;
    }
    return false;
  } catch {
    const numeric = Number(raw);
    return Number.isFinite(numeric) && numeric > 0 && now < numeric;
  }
}

/** 저장 값이 지금 시각 기준으로 아직 유효한지 (컴포넌트 렌더 중 Date.now 를 직접 부르지 않도록 헬퍼로 둔다) */
export function isDismissedNow(raw: string | null | undefined): boolean {
  return isDismissed(raw, Date.now());
}

/** 경로가 제외 목록(정확히 같은 경로 또는 그 하위 경로)에 해당하는지 */
export function isExcludedPath(
  pathname: string,
  excludedPaths: readonly string[] = PAPER_VIDEO_POPUP.excludedPaths,
): boolean {
  const path = pathname.split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/";
  return excludedPaths.some((excluded) => {
    const base = excluded.replace(/\/+$/, "") || "/";
    if (base === "/") return true;
    return path === base || path.startsWith(`${base}/`);
  });
}

/** 지금 이 경로에서 미니 카드를 띄워도 되는지 (설정 on + 제외 경로 아님) */
export function shouldShowPaperPopup(
  pathname: string,
  config: Pick<PaperVideoPopupConfig, "enabled" | "excludedPaths"> = PAPER_VIDEO_POPUP,
): boolean {
  return config.enabled && !isExcludedPath(pathname, config.excludedPaths);
}
