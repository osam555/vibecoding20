import Link from "next/link";

/** 키워드 레이블 3가지 색상: 1 채널·주제(하늘) / 2 도구(보라) / 3 목적(호박) */
const LABEL_STYLES = [
  "bg-sky-100 text-sky-900 hover:bg-sky-200 dark:bg-sky-900/60 dark:text-sky-100 dark:hover:bg-sky-800/70",
  "bg-violet-100 text-violet-900 hover:bg-violet-200 dark:bg-violet-900/60 dark:text-violet-100 dark:hover:bg-violet-800/70",
  "bg-amber-100 text-amber-900 hover:bg-amber-200 dark:bg-amber-900/60 dark:text-amber-100 dark:hover:bg-amber-800/70",
] as const;

export function CourseLabels({ labels }: { labels: readonly [string, string, string] }) {
  return (
    <span className="flex flex-wrap items-center gap-1.5" aria-label={`키워드 ${labels.join(", ")}`}>
      {labels.map((label, i) => (
        <Link
          key={`${label}-${i}`}
          href={`/lectures?q=${encodeURIComponent(label)}`}
          className={`inline-flex h-7 items-center justify-center rounded-full px-2.5 text-[13px] font-bold leading-none transition ${LABEL_STYLES[i]}`}
        >
          <span className="leading-none">#{label}</span>
        </Link>
      ))}
    </span>
  );
}
