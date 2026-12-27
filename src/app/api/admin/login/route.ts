import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, adminPasswordConfigured, adminToken, tokensEqual } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const password = String(form.get("password") ?? "");
  const url = req.nextUrl.clone();
  url.search = "";
  url.pathname = "/admin";

  const expected = adminPasswordConfigured()
    ? await adminToken(process.env.ADMIN_PASSWORD ?? "")
    : "";
  const given = await adminToken(password);
  if (!expected || !tokensEqual(given, expected)) {
    // 무차별 대입을 늦추는 짧은 지연. 실패 이유는 구분해 알려 주지 않는다.
    await new Promise((resolve) => setTimeout(resolve, 700));
    url.search = "?bad=1";
    return NextResponse.redirect(url, 303);
  }
  const res = NextResponse.redirect(url, 303);
  res.cookies.set(ADMIN_COOKIE, expected, {
    httpOnly: true,
    sameSite: "lax",
    secure: true,
    path: "/admin",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
