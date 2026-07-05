import type { Metadata } from "next";

export const metadata: Metadata = { title: "Forgot Password" };

export default function ForgotPasswordPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Forgot password</h1>
      <p className="text-muted-foreground mt-2 text-sm">
        We&apos;ll send you a reset link.
      </p>
    </section>
  );
}
