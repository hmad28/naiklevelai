import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    ok: true,
    message: "Jika email terdaftar, instruksi reset password akan dikirim.",
  });
}
