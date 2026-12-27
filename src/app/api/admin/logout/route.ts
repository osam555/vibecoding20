import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const url = req.nextUrl.clone();
  url.search = "";
  url.pathname = "/admin";
  const res = NextResponse.redirect(url, 303);
  res.cookies.set(ADMIN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: true,
    path: "/admin",
    maxAge: 0,
  });
  return res;
}
