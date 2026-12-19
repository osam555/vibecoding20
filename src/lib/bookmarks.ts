export const TOP100_BOOKMARK_KEY = "vibecoding20-top100-bookmarks";
export const WEEKLY_BOOKMARK_KEY = "vibecoding20-weekly-bookmarks";
export const CUSTOM_REPO_KEY = "vibecoding20-ossaem-custom-repos";

export type CustomRepo = {
  name: string;
  url: string;
  description: string;
  stars?: number;
  forks?: number;
  language?: string;
  license?: string;
  updatedAt?: string;
  homepage?: string;
  topics?: string[];
  addedAt: string;
  manual?: boolean;
};

/** localStorage 원문을 문자열 목록으로 해석한다. 깨진 값은 빈 목록. */
export function parseStringList(raw: string | null): string[] {
  try {
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export function readStringList(key: string): string[] {
  try {
    return parseStringList(window.localStorage.getItem(key));
  } catch {
    return [];
  }
}

export function writeStringList(key: string, values: string[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(values));
  } catch {
    // 저장 실패 시 화면 상태만 유지
  }
}

/** localStorage 원문을 직접 추가 저장소 목록으로 해석한다. 깨진 값은 빈 목록. */
export function parseCustomRepos(raw: string | null): CustomRepo[] {
  try {
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (v): v is CustomRepo =>
        typeof v === "object" && v !== null && typeof (v as CustomRepo).name === "string" && typeof (v as CustomRepo).url === "string",
    );
  } catch {
    return [];
  }
}

export function readCustomRepos(): CustomRepo[] {
  try {
    return parseCustomRepos(window.localStorage.getItem(CUSTOM_REPO_KEY));
  } catch {
    return [];
  }
}

export function writeCustomRepos(values: CustomRepo[]) {
  try {
    window.localStorage.setItem(CUSTOM_REPO_KEY, JSON.stringify(values));
  } catch {
    // 저장 실패 시 화면 상태만 유지
  }
}

/** GitHub 주소(또는 owner/repo)에서 owner/repo를 뽑는다. */
export function parseGithubRepo(input: string): { owner: string; repo: string; url: string } | null {
  const trimmed = input.trim().replace(/\.git$/, "").replace(/\/$/, "");
  const match = trimmed.match(/(?:github\.com[/:])?([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)(?:[/#?].*)?$/);
  if (!match) return null;
  const [, owner, repo] = match;
  if (!owner || !repo) return null;
  return { owner, repo, url: `https://github.com/${owner}/${repo}` };
}

/** GitHub 공개 API로 저장소 기본정보를 가져온다. 실패하면 null. */
export async function fetchGithubRepoInfo(owner: string, repo: string): Promise<CustomRepo | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      full_name?: string;
      html_url?: string;
      description?: string | null;
      stargazers_count?: number;
      forks_count?: number;
      language?: string | null;
      license?: { spdx_id?: string; name?: string } | null;
      pushed_at?: string;
      updated_at?: string;
      homepage?: string | null;
      topics?: string[];
    };
    return {
      name: data.full_name ?? `${owner}/${repo}`,
      url: data.html_url ?? `https://github.com/${owner}/${repo}`,
      description: data.description ?? "",
      stars: data.stargazers_count,
      forks: data.forks_count,
      language: data.language ?? undefined,
      license: data.license?.spdx_id && data.license.spdx_id !== "NOASSERTION" ? data.license.spdx_id : data.license?.name,
      updatedAt: (data.pushed_at ?? data.updated_at)?.slice(0, 10),
      homepage: data.homepage || undefined,
      topics: data.topics?.slice(0, 6),
      addedAt: new Date().toISOString().slice(0, 10),
    };
  } catch {
    return null;
  }
}
