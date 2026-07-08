import { NextResponse } from "next/server";
import { getCollection } from "@/lib/db";

interface UserRecord {
  id: string;
  email: string;
}

export async function POST(request: Request) {
  const body = await request.json();
  const { email } = body as { email: string };

  const users = getCollection<UserRecord>("users");
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return NextResponse.json({ message: "No account found with this email", status: 404 }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
