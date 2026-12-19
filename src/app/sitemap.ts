import type { MetadataRoute } from "next";
import { COURSES } from "@/lib/courses";
import { getAllLessons } from "@/lib/lessons";
import { loadCollection, type RepoDoc } from "@/lib/content";
import { GATED_PATHS } from "@/lib/gate";

const BASE = "https://vibecoding20.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ["/", "/lectures", "/basics", "/skills", "/ideas", "/tips", "/prompts", "/github", "/github/top100", "/homepage", "/homepage/youngliving", "/homepage/uforia-plus", "/shorts-automation-plan"];
  const dynamic = [
    ...COURSES.map((c) => `/lectures/${c.slug}`),
    ...COURSES.flatMap((c) => getAllLessons(c.slug).map((l) => `/lectures/${c.slug}/${l.slug}`)),
    ...(["basics", "skills", "ideas"] as const).flatMap((dir) => loadCollection(dir).map((d) => `/${dir}/${d.slug}`)),
    ...loadCollection<RepoDoc>("repos")
      .filter((d) => d.category !== "GitHub Top 100")
      .map((d) => `/github/${d.slug}`),
  ];
  return [...fixed, ...dynamic]
    .filter((p) => !GATED_PATHS.includes(p))
    .map((p) => ({ url: BASE + p }));
}
