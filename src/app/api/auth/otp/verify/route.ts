import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { code } = body as { code: string };

  if (code !== "123456") {
    return NextResponse.json({ message: "Invalid or expired verification code", status: 400 }, { status: 400 });
  }

  return NextResponse.json({ verified: true });
}
