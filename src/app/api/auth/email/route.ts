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
  const { newEmail, code } = body as {
    currentEmail: string;
    newEmail: string;
    code: string;
  };

  if (code !== "123456") {
    return NextResponse.json({ message: "Invalid or expired verification code", status: 400 }, { status: 400 });
  }

  const users = getCollection<UserRecord>("users");
  const existing = users.find((u) => u.email.toLowerCase() === newEmail.toLowerCase());
  if (existing) {
    return NextResponse.json({ message: "An account with this email already exists", status: 409 }, { status: 409 });
  }

  const index = users.findIndex((u) => u.id === auth.userId);
  if (index === -1) return unauthorized();

  users[index].email = newEmail;
  saveCollection("users", users);

  return NextResponse.json({
    user: {
      id: users[index].id,
      name: users[index].name,
      email: users[index].email,
      role: users[index].role,
    },
  });
}
