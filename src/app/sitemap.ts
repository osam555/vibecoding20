import type { MetadataRoute } from "next";
import { COURSES } from "@/lib/courses";
import { getAllLessons } from "@/lib/lessons";
import { loadCollection, type RepoDoc } from "@/lib/content";
import { GATED_PATHS } from "@/lib/gate";

const BASE = "https://vibecoding20.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/lectures`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/qa`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/jaksim`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/homepage`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/shorts-programs`, changeFrequency: "weekly", priority: 0.8 },
    ...["/basics", "/skills", "/ideas", "/tips", "/prompts", "/github", "/github/top100"].map(
      (p) => ({ url: BASE + p, changeFrequency: "weekly" as const, priority: 0.7 }),
    ),
    // 홈피 구축사례 7건 전부 (이전에는 2건만 들어가 있었다)
    ...["youngliving", "uforia-plus", "punolchi", "pmi-korea-leader-club", "24hrs", "makeupforl", "k-feat"].map(
      (slug) => ({ url: `${BASE}/homepage/${slug}`, changeFrequency: "monthly" as const, priority: 0.6 }),
    ),
  ];
  const dynamic: MetadataRoute.Sitemap = [
    ...COURSES.map((c) => ({
      url: `${BASE}/lectures/${c.slug}`,
      ...(c.uploadedAt ? { lastModified: c.uploadedAt } : {}),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...COURSES.flatMap((c) =>
      getAllLessons(c.slug).map((l) => ({
        url: `${BASE}/lectures/${c.slug}/${l.slug}`,
        ...(c.uploadedAt ? { lastModified: c.uploadedAt } : {}),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ),
    ...(["basics", "skills", "ideas"] as const).flatMap((dir) =>
      loadCollection(dir).map((d) => ({
        url: `${BASE}/${dir}/${d.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.5,
      })),
    ),
    ...loadCollection<RepoDoc>("repos")
      .filter((d) => d.category !== "GitHub Top 100")
      .map((d) => ({
        url: `${BASE}/github/${d.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.5,
      })),
  ];
  return [...fixed, ...dynamic].filter(
    (entry) => !GATED_PATHS.some((p) => entry.url === BASE + p),
  );
}
