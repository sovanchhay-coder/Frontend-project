import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-dvh items-center justify-center"
    >
      <Loader2
        className="text-muted-foreground size-8 animate-spin"
        aria-hidden
      />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
