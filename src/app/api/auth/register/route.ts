import { NextResponse } from "next/server";
import { getCollection, saveCollection } from "@/lib/db";
import { signToken } from "@/lib/auth";
import type { AuthUser } from "@/redux/slices/authSlice";

interface UserRecord extends AuthUser {
  password: string;
  blocked?: boolean;
  createdAt: string;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, password } = body as {
      name: string;
      email: string;
      phone: string;
      password: string;
    };

    if (!name || !email || !password) {
      return NextResponse.json({ message: "Name, email, and password are required", status: 400 }, { status: 400 });
    }

    const users = getCollection<UserRecord>("users");
    const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return NextResponse.json({ message: "An account with this email already exists", status: 409 }, { status: 409 });
    }

    const newUser: UserRecord = {
      id: `user-${Date.now()}`,
      name,
      email,
      phone: phone ?? "",
      role: "user",
      avatarUrl: "/assets/images/avatars/default.png",
      password,
      blocked: false,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveCollection("users", users);

    const token = signToken(newUser.id, newUser.role);
    const response = NextResponse.json({
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        avatarUrl: newUser.avatarUrl,
      },
      token,
    });

    const sessionCookie = JSON.stringify({ role: newUser.role });
    response.cookies.set("svc_session", sessionCookie, {
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
      sameSite: "lax",
    });
    response.cookies.set("token", token, {
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
      sameSite: "lax",
      httpOnly: true,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { message: "Registration failed. Please try again.", status: 500 },
      { status: 500 },
    );
  }
}
