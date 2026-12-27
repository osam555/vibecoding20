import { cookies } from "next/headers";

/**
 * 관리자 전용 인증. 수강생 게이트(GATE_PASSWORD)와 분리한다.
 * 비밀번호는 Vercel 환경변수 ADMIN_PASSWORD(운영)에만 둔다. 없거나 짧으면 잠근다.
 */
export const ADMIN_COOKIE = "vc_admin";
const MIN_PASSWORD_LENGTH = 8;

export function adminPasswordConfigured(): boolean {
  return (process.env.ADMIN_PASSWORD ?? "").length >= MIN_PASSWORD_LENGTH;
}

export async function adminToken(password: string): Promise<string> {
  if (!password) return "";
  const buf = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode("vc-admin:" + password),
  );
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** 길이가 같을 때만 상수 시간으로 비교한다(해시끼리 비교하므로 길이는 항상 같다). */
export function tokensEqual(a: string, b: string): boolean {
  if (!a || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function isAdmin(): Promise<boolean> {
  if (!adminPasswordConfigured()) return false;
  const expected = await adminToken(process.env.ADMIN_PASSWORD ?? "");
  const given = (await cookies()).get(ADMIN_COOKIE)?.value ?? "";
  return tokensEqual(given, expected);
}
