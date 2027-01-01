import type { Course } from "@/lib/courses";

const LEVEL_STYLES: Record<Course["level"], { dots: string; className: string }> = {
  "왕초보": {
    dots: "●○○○",
    className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200",
  },
  "초급": {
    dots: "●●○○",
    className: "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200",
  },
  "중급": {
    dots: "●●●○",
    className: "bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-200",
  },
  "고급": {
    dots: "●●●●",
    className: "bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200",
  },
};

export function LevelBadge({ level }: { level: Course["level"] }) {
  const style = LEVEL_STYLES[level];
  return (
    <span
      className={`inline-flex h-7 items-center justify-center gap-1.5 rounded-full px-2.5 text-[13px] font-black leading-none ${style.className}`}
    >
      <span className="leading-none">{level}</span>
      <span aria-hidden="true" className="text-[9px] leading-none tracking-[0.12em]">
        {style.dots}
      </span>
    </span>
  );
}
