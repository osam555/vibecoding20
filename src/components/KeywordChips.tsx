import Link from "next/link";

export function KeywordChips({
  keywords,
  title = "관련 키워드",
}: {
  keywords: readonly string[];
  title?: string;
}) {
  if (!keywords.length) return null;
  return (
    <nav aria-label={title} className="mt-10">
      <h2 className="text-base font-black">{title}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {keywords.map((k) => (
          <Link
            key={k}
            href={`/search?q=${encodeURIComponent(k)}`}
            className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-card px-4 py-2 text-sm font-bold text-muted transition hover:border-accent hover:text-accent"
          >
            {k}
          </Link>
        ))}
      </div>
    </nav>
  );
}
