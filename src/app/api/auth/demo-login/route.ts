import { NextRequest, NextResponse } from "next/server";
import { setSessionCookie, signSession } from "@/lib/auth";

export async function GET(request: NextRequest) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Demo login is disabled in production." }, { status: 404 });
  }

  const role = request.nextUrl.searchParams.get("role") === "admin" ? "admin" : "student";
  const fallback = role === "admin" ? "/admin" : "/dashboard";
  const next = request.nextUrl.searchParams.get("next") || fallback;
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : fallback;

  const response = NextResponse.redirect(new URL(safeNext, request.url));
  setSessionCookie(
    response,
    await signSession({
      id: role === "admin" ? "00000000-0000-0000-0000-000000000001" : "00000000-0000-0000-0000-000000000002",
      name: role === "admin" ? "Admin Demo" : "Student Demo",
      email: role === "admin" ? "admin@naiklevel.ai" : "student@naiklevel.ai",
      role,
    }),
  );

  return response;
}
