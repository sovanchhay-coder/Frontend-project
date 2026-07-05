import Link from "next/link";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Unauthorized" };

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 text-center">
      <Lock className="text-muted-foreground size-12" aria-hidden />
      <p className="text-muted-foreground mt-6 text-sm font-semibold tracking-[0.14em] uppercase">
        401
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">
        Authentication required
      </h1>
      <p className="text-muted-foreground mt-2 max-w-md">
        You need to sign in to access this page.
      </p>
      <Button asChild className="mt-8">
        <Link href="/login">Sign in</Link>
      </Button>
    </main>
  );
}
