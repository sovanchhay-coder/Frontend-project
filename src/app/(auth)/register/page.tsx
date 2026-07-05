import type { Metadata } from "next";

export const metadata: Metadata = { title: "Create Account" };

export default function RegisterPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Create account</h1>
      <p className="text-muted-foreground mt-2 text-sm">
        Join SVC Store to start shopping.
      </p>
    </section>
  );
}
