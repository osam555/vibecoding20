"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const NAV = [
  { href: "/lectures", label: "강좌" },
  { href: "/skills", label: "스킬" },
  { href: "/prompts", label: "프롬프트" },
  { href: "/github", label: "GitHub" },
  { href: "/homepage", label: "홈피 구축사례" },
  { href: "/shorts-programs", label: "쇼츠 자동화 프로그램" },
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <div className="flex min-w-0 items-center gap-0.5 overflow-x-auto text-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-1">
      {NAV.map(({ href, label }) => {
        const active = pathname === href || pathname.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            className={`whitespace-nowrap rounded-md px-2 py-1.5 transition sm:px-2.5 ${
              active ? "bg-accent-soft font-bold text-accent" : "text-muted hover:text-foreground"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </div>
  );
}
