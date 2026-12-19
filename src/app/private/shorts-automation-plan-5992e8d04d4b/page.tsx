import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// 비공개 자료: 목록·사이트맵에 넣지 않고, 검색 색인도 막는다. 직접 링크로만 연다.
export const metadata: Metadata = {
  title: "쇼츠 자동화 4개 프로그램 기획서",
  description: "비공개 기획 자료",
  robots: { index: false, follow: false, nocache: true },
  openGraph: { title: "쇼츠 자동화 4개 프로그램 기획서", description: "비공개 기획 자료" },
};

const PLAN = "목적: 해외에서 검증된 짧은 영상 소재를 한국 쇼츠·일본 쇼츠·인스타그램 캐러셀로 재가공하는 과정을 단계별로 자동화한다.\n\n> 원칙: 한 번에 전부 만들지 않는다. 1번부터 순서대로 만들고, 각 단계가 실제로 쓸 만한지 확인한 뒤 다음으로 넘어간다. 수익 수치는 영상 속 주장일 뿐 보장하지 않는다. 저작권·플랫폼 정책 판단은 프로그램이 대신하지 않는다.\n\n---\n\n## 전체 구조\n\n```text\n[1 쇼츠 헌터] 소재 찾기 → [2 대본 작성] 대본·제목·현지화 → [3 릴팩형 자동 제작] 영상·캐러셀 자동 제작 → [4 자동 업로드·원격 지시] 게시·원격 제어\n```\n\n- 1·2번은 반자동: 사람이 선택·검수한다.\n- 3·4번은 풀 자동화 표방: 검수 단계를 반드시 남긴다.\n- 공통 데이터: 소재 후보, 원본 링크, 대본, 음성, 자막, 편집본, 게시 기록을 한 프로젝트 단위로 묶어 저장한다.\n\n---\n\n## 1. 쇼츠 헌터\n\n### 목적\n구독자는 적지만 조회수가 높은 해외 쇼츠를 찾아 소재 후보를 만든다. AI 성우와 자동 자막 편집까지 한곳에서 한다.\n\n### 기능\n- 키워드·카테고리(동물·테크·쇼핑 등) 인기 쇼츠 검색\n- 한국어 검색어 → 일본어 번역 검색 전환\n- 구독자 범위 필터(예: 1만~10만), 조회수·게시일 표시\n- 소재 후보 저장, 원본 링크·출처 표기 기록\n- AI 성우: 목소리·톤 선택, 한국어·일본어 등 다국어\n- 편집기: 음성 타이밍 자동 자막, 폰트·애니메이션, 장면 자르기, 원본 소리 끄기, 화면 확대, 자막 줄 나누기\n\n### 입력 · 출력\n- 입력: 검색어·카테고리·언어·구독자 범위, 대본 텍스트, 원본 영상 파일\n- 출력: 소재 후보 목록, AI 음성 파일, 자막 들어간 편집본\n\n### 기술 구성\n- 웹 화면 + 서버 API\n- YouTube Data API 등 공개 API로 검색·조회수·구독자 수집 (할당량 관리 필요)\n- 번역 API, TTS API(다국어 음성)\n- 영상 처리: FFmpeg 기반 자막 합성·자르기·비율 변환\n- 저장: 프로젝트 단위 파일·메타데이터 DB\n\n### 개발 단계\n1. 소재 검색·필터·후보 저장\n2. AI 성우 붙이기\n3. 자동 자막·기본 편집\n4. 일본어판 변환 보조(장면 순서 바꾸기 등)\n\n### 비용\n- 개발: 자체 개발 시 인건비 외 초기 비용 낮음\n- 운영: YouTube API 할당량, 번역·TTS 사용료(건당), 서버·스토리지\n- TTS는 사용량이 늘면 비용이 가장 먼저 커진다.\n\n### 한계·리스크\n- 검색 데이터 출처·갱신 주기, 플랫폼별 지원 범위가 제한된다.\n- 잘된 소재를 찾아도 조회수는 보장되지 않는다.\n- 원본 영상 사용의 저작권·재사용 콘텐츠 정책 판단은 사람이 해야 한다.\n\n---\n\n## 2. 대본 작성 프로그램\n\n### 목적\n참고 영상의 제목·댓글을 넣어 쇼츠 대본·제목·고정 댓글·일본어판·캐러셀 문구를 만든다.\n\n### 기능\n- 제목·댓글 입력 → 구간 나뉜 대본 생성\n- 댓글에서 제품 정보·칭찬·비판·화제 포인트 추출해 편집 아이디어 제시\n- 제목 제안, 찬반 유도 고정 댓글 제안\n- 한 줄 지시로 일본 쇼츠 대본 변환, 한국어 해석·줄 나눔 표시, 일본어만 따로 복사\n- 인스타 캐러셀 카드별 문구 변환\n- 톤·길이·형식 수정 반복\n\n### 입력 · 출력\n- 입력: 참고 영상 제목, 댓글 전체, 변환 지시\n- 출력: 구간별 대본, 제목·고정 댓글, 일본어 대본, 캐러셀 문구\n\n### 기술 구성\n- LLM API + 프롬프트 템플릿(대본 구조: 누가·어떤 상황에서·무엇을·어떤 형식으로)\n- 댓글 수집은 공식 API 범위 내에서만, 수동 복사 입력도 지원\n- 결과 복사·내보내기, 1번 쇼츠 헌터와 연동\n\n### 개발 단계\n1. 대본 생성 기본형\n2. 제목·고정 댓글 제안\n3. 일본어 변환·캐러셀 문구\n4. 쇼츠 헌터 연동(대본 → 음성·자막 바로 연결)\n\n### 비용\n- LLM API 사용료(대본 1건당 소액), 서버 비용\n- 모델 품질에 따라 비용 차이가 크다.\n\n### 한계·리스크\n- 댓글의 잘못된 효능·의료 정보가 대본에 섞일 수 있다. 사실 확인 단계가 필요하다.\n- 일본어를 모르면 번역 오류를 검수하기 어렵다.\n- 표절·유사도 검사는 별도 설계가 필요하다.\n\n---\n\n## 3. 릴팩형 자동 제작\n\n### 목적\n영상 링크나 파일만 넣으면 대본·편집점·자막·제목까지 자동 제작해 한국 쇼츠·일본 쇼츠·인스타 캐러셀을 한 번에 만든다.\n\n### 기능\n- 장르 선택, 영상 링크·파일·소재 텍스트 입력\n- AI가 영상 내용을 읽어 대본 작성, 편집점 선정\n- 대사·자막·자막 효과, 화면 비율·분할, 위아래 제목 자동 배치\n- 한국판·일본판·캐러셀(표지 자동 생성, 4:5 비율) 동시 제작\n- 소재만 입력해도 제작하는 모드\n- 결과 검수·수정 화면, 내보내기\n\n### 입력 · 출력\n- 입력: 장르, 영상 링크·파일 또는 소재 텍스트\n- 출력: 자막·제목 들어간 한국 쇼츠, 일본 쇼츠, 캐러셀 게시물\n\n### 기술 구성\n- 영상 분석: 장면 분할, 음성 인식(STT), 핵심 구간 선정\n- LLM 대본 생성(2번 재사용), TTS(1번 재사용)\n- FFmpeg 렌더링 파이프라인, 캐러셀 이미지 생성(템플릿 기반)\n- 작업 큐: 제작 시간이 길어 비동기 처리와 진행 상태 표시 필요\n\n### 개발 단계\n1. 링크 입력 → 한국 쇼츠 1개 자동 제작\n2. 일본판 동시 제작\n3. 캐러셀 제작\n4. 소재 텍스트 입력 모드, 검수·수정 화면 고도화\n\n### 비용\n- STT·LLM·TTS API 사용료 합산, 렌더링 서버 비용\n- 4개 중 운영 비용이 가장 크다. 건당 원가를 먼저 계산하고 시작한다.\n\n### 한계·리스크\n- 편집점·대본 품질이 소재마다 흔들린다. 실패 사례와 오류 복구 설계가 필요하다.\n- 원본과의 유사도, 저작권 판단은 보장되지 않는다.\n- 지원 언어·플랫폼·파일 형식·생성 제한을 명확히 정해야 한다.\n\n---\n\n## 4. 자동 업로드·원격 지시\n\n### 목적\n완성 영상을 휴대폰으로 자동 업로드하고, 휴대폰 한 줄 지시로 제작·업로드를 원격 실행한다.\n\n### 기능\n- 완성 파일 경로 입력 → 휴대폰이 유튜브 앱을 열어 영상 선택·제목 입력·공개 상태 설정·업로드\n- 휴대폰 메모 한 줄 지시 → PC 화면 제어, 제작·업로드 실행\n- 업로드 결과 보고, 실패 시 알림\n\n### 입력 · 출력\n- 입력: 완성 영상 파일·제목·공개 상태, 또는 자연어 한 줄 지시\n- 출력: 업로드 완료된 쇼츠, 실행 결과 보고\n\n### 기술 구성\n- 우선 공식 API 업로드(YouTube Data API) 검토: 계정 인증·할당량 제한 확인\n- 앱 화면 자동 조작은 최후 수단: 기기 연결, 화면 인식, 로그인 상태 유지 필요\n- 원격 지시: 메신저·웹훅으로 명령 수신, 실행 권한 분리, 실행 로그 기록\n\n### 개발 단계\n1. 공식 API 업로드 1개 계정\n2. 제목·공개 상태·예약 게시 설정\n3. 원격 지시 수신·실행·보고\n4. 다기기·다계정은 정책 검토 후에만\n\n### 비용\n- API 할당량, 기기·연결 유지 비용\n- 계정 보안 사고 시 손실이 가장 크다.\n\n### 한계·리스크\n- 앱 화면 변경, 로그인·인증·캡차가 뜨면 자동 조작이 멈춘다.\n- 원격 제어는 계정·기기 보안 위험이 크다. 권한 분리와 로그가 필수다.\n- 다계정·반복 업로드는 플랫폼 정책 리스크가 있다.\n\n---\n\n## 개발 순서와 판단 기준\n\n| 순서 | 프로그램 | 먼저 만드는 이유 | 다음으로 넘어가는 기준 |\n|---|---|---|---|\n| 1 | 쇼츠 헌터 | 소재가 없으면 나머지가 의미 없음 | 후보 소재를 실제로 골라 쓸 수 있음 |\n| 2 | 대본 작성 | 1번과 붙으면 반자동 제작 완성 | 대본 품질이 손수정 적게 쓸 수준 |\n| 3 | 릴팩형 자동 제작 | 1·2번 재사용으로 비용 절감 | 건당 원가와 품질이 허용 범위 |\n| 4 | 자동 업로드·원격 지시 | 게시 병목이 생긴 뒤에 필요 | 공식 API로 가능한 범위 확정 |\n\n- 각 단계마다 실제 소재 5~10개로 시험하고, 품질·원가·시간을 기록한다.\n- 검수 단계를 없애지 않는다. 자동화는 제작 속도를 올리는 도구이고, 게시 판단은 사람이 한다.\n\n## 공통 리스크\n\n- 저작권: 해설·더빙을 더해도 공정 사용이 보장되지 않는다. 원본 권리, 사용 범위, 변형 정도에 따라 달라진다.\n- 플랫폼 정책: 재사용 콘텐츠, 반복 업로드, 다계정 운용은 계정 제재 사유가 될 수 있다.\n- 사실 확인: 댓글·AI 대본의 효능·의료 정보는 게시 전 확인한다.\n- 비용: TTS·LLM·렌더링 사용료가 건당 원가를 결정한다. 무료 혜택처럼 보여도 실제 조건을 먼저 계산한다.\n- 보안: 계정 인증 정보와 원격 제어 권한은 분리 보관하고 실행 로그를 남긴다.\n\n## 다음 결정\n\n1. 1번 쇼츠 헌터부터 개발 시작할지\n2. 대상 플랫폼 범위(유튜브만 / 인스타 포함)\n3. 건당 원가 상한\n";

const STEPS = [
  { n: "1", name: "쇼츠 헌터", desc: "소재 찾기 · AI 성우 · 자막 편집" },
  { n: "2", name: "대본 작성", desc: "대본 · 제목 · 일본어판 · 캐러셀 문구" },
  { n: "3", name: "릴팩형 자동 제작", desc: "링크만 넣으면 영상 · 캐러셀 제작" },
  { n: "4", name: "자동 업로드 · 원격 지시", desc: "게시 · 원격 실행 · 결과 보고" },
];

export default function PrivateShortsAutomationPlanPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10 md:px-8 md:py-14">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-line bg-card px-3 py-1 text-xs font-bold text-muted">🔒 비공개 자료</span>
        <span className="rounded-full border border-line bg-card px-3 py-1 text-xs font-bold text-muted">작성일 2026-12-20</span>
        <span className="rounded-full border border-line bg-card px-3 py-1 text-xs font-bold text-muted">직접 링크로만 열립니다</span>
      </div>

      <h1 className="mt-6 text-3xl font-black leading-tight tracking-tight md:text-5xl">
        쇼츠 자동화
        <br />
        4개 프로그램 기획서
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
        해외에서 검증된 짧은 영상 소재를 한국 쇼츠 · 일본 쇼츠 · 인스타그램 캐러셀로
        재가공하는 과정을 단계별로 자동화합니다. 한 번에 전부 만들지 않고 1번부터 순서대로
        만들며, 각 단계가 실제로 쓸 만한지 확인한 뒤 다음으로 넘어갑니다.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s) => (
          <div key={s.n} className="rounded-2xl border border-line bg-card p-5">
            <div className="text-xs font-black tracking-widest text-accent">STEP {s.n}</div>
            <div className="mt-2 text-lg font-black leading-snug">{s.name}</div>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
          </div>
        ))}
      </div>

      <article className="mt-10 rounded-3xl border border-line bg-card px-5 py-7 md:px-9 md:py-10">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h2: ({ children }) => (
              <h2 className="mt-12 border-t border-line pt-8 text-2xl font-black tracking-tight first:mt-0 first:border-t-0 first:pt-0 md:text-3xl">{children}</h2>
            ),
            h3: ({ children }) => <h3 className="mt-8 text-lg font-black tracking-tight md:text-xl">{children}</h3>,
            p: ({ children }) => <p className="mt-3 leading-8 text-foreground/90">{children}</p>,
            ul: ({ children }) => <ul className="mt-3 space-y-2 pl-5 leading-7 text-foreground/90 [list-style:disc]">{children}</ul>,
            ol: ({ children }) => <ol className="mt-3 space-y-2 pl-5 leading-7 text-foreground/90 [list-style:decimal]">{children}</ol>,
            li: ({ children }) => <li className="pl-1">{children}</li>,
            blockquote: ({ children }) => (
              <blockquote className="mt-5 rounded-2xl border border-line bg-background px-5 py-4 font-medium leading-8">{children}</blockquote>
            ),
            code: ({ children }) => (
              <code className="rounded-md bg-background px-1.5 py-0.5 font-mono text-[0.9em]">{children}</code>
            ),
            pre: ({ children }) => (
              <pre className="mt-5 overflow-x-auto rounded-2xl border border-line bg-background p-5 font-mono text-sm leading-7">{children}</pre>
            ),
            table: ({ children }) => (
              <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm leading-6">{children}</table>
              </div>
            ),
            th: ({ children }) => <th className="border-b border-line bg-background px-4 py-3 font-black">{children}</th>,
            td: ({ children }) => <td className="border-b border-line px-4 py-3 align-top">{children}</td>,
            hr: () => <hr className="mt-10 border-line" />,
            strong: ({ children }) => <strong className="font-black">{children}</strong>,
          }}
        >
          {PLAN}
        </ReactMarkdown>
      </article>

      <p className="mt-6 text-sm leading-relaxed text-muted">
        이 페이지는 공개 목록과 검색에 노출되지 않습니다. 링크를 받은 사람만 열 수 있으니
        공유할 때 주의하세요.
      </p>
    </div>
  );
}
