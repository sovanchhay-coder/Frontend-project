import { cn } from "@/utils/cn";

export interface SkeletonProps {
  className?: string;
}

/** Simple shimmering skeleton block for loading states. */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden
      className={cn("bg-muted animate-pulse rounded-md", className)}
    />
  );
}
