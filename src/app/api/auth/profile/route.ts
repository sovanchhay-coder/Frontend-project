import { NextResponse } from "next/server";
import { getCollection, saveCollection } from "@/lib/db";
import { getAuth, unauthorized } from "@/lib/auth";

interface UserRecord {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role: string;
  avatarUrl?: string;
  password: string;
  blocked?: boolean;
  createdAt: string;
}

export async function PATCH(request: Request) {
  const auth = await getAuth(request);
  if (!auth) return unauthorized();

  const body = await request.json();
  const { name, phone, address } = body as {
    name?: string;
    phone?: string;
    address?: string;
  };

  const users = getCollection<UserRecord>("users");
  const index = users.findIndex((u) => u.id === auth.userId);
  if (index === -1) return unauthorized();

  if (name) users[index].name = name;
  if (phone !== undefined) users[index].phone = phone;
  if (address !== undefined) users[index].address = address;
  saveCollection("users", users);

  return NextResponse.json({
    user: {
      id: users[index].id,
      name: users[index].name,
      email: users[index].email,
      phone: users[index].phone,
      address: users[index].address,
      role: users[index].role,
      avatarUrl: users[index].avatarUrl,
    },
  });
}
