import type { Metadata } from "next";
import { RegisterForm } from "@/features/auth";

export const metadata: Metadata = { title: "Create Account" };

export default function RegisterPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight">Create account</h1>
        <p className="text-muted-foreground text-sm">
          Join SVC Store to start shopping faster and smarter.
        </p>
      </div>
      <RegisterForm />
    </section>
  );
}
