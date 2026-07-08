import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    challengeId: `challenge-${Date.now()}`,
    expiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
  });
}
