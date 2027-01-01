import type { Course } from "@/lib/courses";
import type { LessonMeta } from "@/lib/lessons";
import { CopyButton } from "@/components/CopyButton";

/**
 * 왕초보용 시작 프롬프트.
 * 강좌 등급이 초급·중급·고급이어도 처음 오는 분이 그대로 복사해
 * 뮤즈·피클·클로드 어디에든 붙여 넣고 시작할 수 있게,
 * 강좌 정보(제목·배우는 것·준비물·강 목록)로 강좌마다 다르게 만든다.
 */
export function beginnerPrompt(course: Course, lessons: readonly LessonMeta[]): string {
  const lessonLines = lessons
    .slice(0, 8)
    .map((l) => `  ${l.number}강. ${l.title}`)
    .join("\n");
  const more = lessons.length > 8 ? `\n  …이후 ${lessons.length - 8}강은 강좌 페이지 순서대로` : "";
  const lessonsBlock = lessons.length
    ? `\n- 강좌 순서:\n${lessonLines}${more}`
    : "";

  return `[역할]
너는 왕초보를 옆에서 도와주는 선생님이자 실행 도우미야.
어려운 말은 쉬운 말로 바꿔서 설명해 줘.

[입력]
- 강좌: 「${course.title}」 (등급: ${course.level})
- 강좌 주소: https://vibecoding20.vercel.app/lectures/${course.slug}
- 이 강좌에서 배우는 것: ${course.outcome}
- 준비물: ${course.needs ?? "강좌 안에서 안내하는 대로"}
- 내 상황: [여기에 내 목적을 한 줄로 적어 주세요. 예: ${course.promptExample ?? "내 가게 홍보에 쓰고 싶어요"}]${lessonsBlock}

[단계]
1. 먼저 내가 결정해야 할 것만 최대 3개로 짧게 물어봐 줘. 나머지는 네가 정해서 진행해 줘.
2. 강좌 순서대로, 한 번에 한 단계씩만 진행해 줘. 한 단계가 끝나면 "됐어요"라고 답할 때까지 다음으로 넘어가지 마.
3. 내가 직접 눌러야 하는 곳은 화면에서 무엇을 누르는지 순서대로 알려 줘.
4. 막히거나 오류가 나면, 원인을 쉬운 말로 설명하고 고치는 방법을 한 가지씩만 알려 줘.
5. 돈이 드는 일, 게시·발송·삭제처럼 되돌리기 어려운 일은 하기 전에 꼭 내 승인을 받아 줘.

[출력]
- 매 단계마다 "지금 할 일 1개"를 먼저 보여 주고, 설명은 그 아래에 짧게 붙여 줘.
- 복사해서 붙여 넣을 문장이 있으면 따로 칸으로 나눠서 보여 줘.

[검수]
- 마지막에 결과물이 실제로 되는지 함께 확인해 줘. 안 되면 된 것처럼 말하지 말고, 무엇이 안 됐는지 알려 줘.
- 끝난 뒤에는 다음에 이어서 할 일 1가지를 제안해 줘.`;
}

export function BeginnerPrompt({
  course,
  lessons,
}: {
  course: Course;
  lessons: readonly LessonMeta[];
}) {
  const prompt = beginnerPrompt(course, lessons);
  const isBeginner = course.level === "왕초보";
  return (
    <section
      id="beginner-prompt"
      aria-label="왕초보용 시작 프롬프트"
      className="mt-10 scroll-mt-20 rounded-2xl border-2 border-[#14532d] bg-card p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex h-7 items-center justify-center rounded-full bg-[#14532d] px-3 text-[13px] font-black leading-none text-white">
          왕초보용 시작 프롬프트
        </span>
        {["뮤즈", "피클", "클로드"].map((tool) => (
          <span
            key={tool}
            className="inline-flex h-7 items-center justify-center rounded-full border border-line px-2.5 text-[13px] font-bold leading-none text-muted"
          >
            {tool}에서 사용
          </span>
        ))}
      </div>
      <h2 className="mt-3 text-xl font-black tracking-tight sm:text-2xl">
        처음이어도 괜찮아요. 복사해서 그대로 붙여 넣으세요
      </h2>
      <p className="mt-1 leading-relaxed text-muted">
        {isBeginner
          ? "아래 프롬프트를 복사해 뮤즈·피클·클로드 중 쓰는 곳에 붙여 넣으면, 한 단계씩 안내받으며 이 강좌를 시작할 수 있습니다."
          : `이 강좌는 ${course.level} 등급이지만, 아래 왕초보용 프롬프트를 복사해 뮤즈·피클·클로드 중 쓰는 곳에 붙여 넣으면 한 단계씩 안내받으며 시작할 수 있습니다.`}{" "}
        붙여 넣기 전에 <strong className="text-foreground">[내 상황]</strong> 한 줄만 내 목적에 맞게
        바꿔 주세요.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <CopyButton
          text={prompt}
          label="왕초보용 프롬프트 복사하기 📋"
          copiedLabel="복사됨 ✅ 이제 붙여 넣으세요"
          ariaLabel={`${course.title} 왕초보용 시작 프롬프트 복사하기`}
          className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#14532d] px-6 py-3 text-base font-black leading-none text-white transition hover:opacity-90 active:scale-[0.98]"
        />
        <span className="text-sm text-muted">복사 → 뮤즈·피클·클로드에 붙여 넣기 → 질문에 답하기</span>
      </div>
      <pre className="mt-4 max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-line bg-surface p-4 text-sm leading-relaxed">
        {prompt}
      </pre>
    </section>
  );
}
