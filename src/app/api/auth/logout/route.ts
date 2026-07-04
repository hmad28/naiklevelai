import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/auth";

export function GET(request: Request) {
  const response = NextResponse.redirect(new URL("/login", request.url));
  clearSessionCookie(response);
  return response;
}
