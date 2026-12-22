import Link from "next/link";

/**
 * miniapp-crm 강좌용 "따라 하기 전 사전 준비" 안내 박스.
 * 내용은 /lectures/kakao-droidpod 2강 「설치와 연결」의 단계별 설치 5단계와 맞춘다.
 */
const DROIDPOD_INSTALL_STEPS = [
  {
    title: "APK 설치",
    body: "전용 폰에서 공식 설치 페이지(https://hyunseob.github.io/droidpod/)를 열어 DroidPod(APK)를 설치합니다. 공식 페이지 주소가 맞는지 먼저 확인합니다.",
  },
  {
    title: "제한된 설정 허용",
    body: "Android 13 이상이면 앱 정보에서 제한된 설정을 허용해야 할 수 있습니다. 설치가 막히면 이 단계부터 확인합니다.",
  },
  {
    title: "앱 안 점검 완료",
    body: "Tailscale 로그인을 포함해 앱이 안내하는 점검 5단계를 끝까지 마칩니다. 중간에 멈추면 연결이 되지 않습니다.",
  },
  {
    title: "에이전트 연결",
    body: "에이전트에 DroidPod가 보여 주는 URL을 등록하고, 폰 화면의 6자리 코드를 동의 페이지에만 입력합니다.",
  },
  {
    title: "읽기부터 시험",
    body: "연결 뒤에는 폰 상태 확인과 알림 읽기부터 맡기고, 답장 전송은 그다음에 시험합니다.",
  },
];

export function DroidPodInstallNotice() {
  return (
    <section
      aria-labelledby="droidpod-prep-title"
      className="rounded-2xl border-2 border-accent bg-accent-soft/60 p-6 sm:p-8"
    >
      <div className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-sm font-bold text-white">
        <span aria-hidden="true">📱</span> 따라 하기 전 사전 준비
      </div>
      <h2
        id="droidpod-prep-title"
        className="mt-4 text-2xl font-black leading-snug tracking-tight sm:text-3xl"
      >
        카카오톡을 자동으로 읽고 보내려면 먼저 폰에 DroidPod(연결 프로그램)을 설치해야 합니다.
      </h2>
      <p className="mt-3 text-lg leading-relaxed text-muted">
        메인 폰이 아니라 남는 안드로이드 폰(전용 폰)에 설치합니다. 순서는 아래 다섯 단계뿐입니다.
      </p>

      <ol className="mt-5 space-y-3">
        {DROIDPOD_INSTALL_STEPS.map((step, index) => (
          <li
            key={step.title}
            className="flex gap-3 rounded-xl border border-line bg-card p-4"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-xl font-black text-white">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-lg font-black leading-snug sm:text-xl">{step.title}</div>
              <div className="mt-1 break-words text-base leading-relaxed text-muted sm:text-lg">
                {step.body}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6">
        <Link
          href="/lectures/kakao-droidpod/lesson-02"
          className="inline-flex w-full items-center justify-center rounded-xl bg-accent px-6 py-4 text-center text-lg font-black leading-snug text-white transition hover:opacity-90 sm:w-auto sm:text-xl"
        >
          DroidPod 설치 5단계 자세히 보기 →
        </Link>
        <p className="mt-2 text-sm text-muted">
          「피클로 카톡 발송 자동화」 강좌 · 2강 설치와 연결에서 화면과 함께 더 자세히 설명합니다.
        </p>
      </div>
    </section>
  );
}
