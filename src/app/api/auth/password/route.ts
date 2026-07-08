import { NextResponse } from "next/server";
import { getCollection, saveCollection } from "@/lib/db";
import { getAuth, unauthorized } from "@/lib/auth";

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: string;
  password: string;
  blocked?: boolean;
  createdAt: string;
}

export async function PATCH(request: Request) {
  const auth = await getAuth(request);
  if (!auth) return unauthorized();

  const body = await request.json();
  const { currentPassword, newPassword, code } = body as {
    currentPassword: string;
    newPassword: string;
    code: string;
  };

  if (code !== "123456") {
    return NextResponse.json({ message: "Invalid or expired verification code", status: 400 }, { status: 400 });
  }

  const users = getCollection<UserRecord>("users");
  const index = users.findIndex((u) => u.id === auth.userId);
  if (index === -1) return unauthorized();

  if (users[index].password !== currentPassword) {
    return NextResponse.json({ message: "Current password is incorrect", status: 401 }, { status: 401 });
  }

  users[index].password = newPassword;
  saveCollection("users", users);

  return NextResponse.json({ success: true });
}
