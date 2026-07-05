import Link from "next/link";
import { ShieldX } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Forbidden" };

export default function ForbiddenPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 text-center">
      <ShieldX className="text-destructive size-12" aria-hidden />
      <p className="text-muted-foreground mt-6 text-sm font-semibold tracking-[0.14em] uppercase">
        403
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">
        Access denied
      </h1>
      <p className="text-muted-foreground mt-2 max-w-md">
        You don&apos;t have permission to view this page with your current role.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Back to home</Link>
      </Button>
    </main>
  );
}
