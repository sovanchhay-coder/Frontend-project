import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/features/auth";

export const metadata: Metadata = { title: "Forgot Password" };

export default function ForgotPasswordPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight">Forgot password</h1>
        <p className="text-muted-foreground text-sm">
          We&apos;ll send you a secure reset link.
        </p>
      </div>
      <ForgotPasswordForm />
    </section>
  );
}
