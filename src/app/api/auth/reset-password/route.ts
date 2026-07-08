import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { token, password } = body as { token: string; password: string };

  if (!token || !password || password.length < 8) {
    return NextResponse.json({ message: "Invalid reset request", status: 400 }, { status: 400 });
  }

  return NextResponse.json({ success: true });
}
