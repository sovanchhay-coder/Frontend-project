import type { Metadata } from "next";

export const metadata: Metadata = { title: "Reset Password" };

export default function ResetPasswordPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Reset password</h1>
      <p className="text-muted-foreground mt-2 text-sm">
        Choose a new password for your account.
      </p>
    </section>
  );
}
