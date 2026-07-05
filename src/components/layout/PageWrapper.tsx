import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export interface PageWrapperProps {
  children: ReactNode;
  className?: string;
  /** Constrain content to the site max width with responsive gutters. */
  contained?: boolean;
}

/** Consistent page padding / max-width wrapper used across portals. */
export function PageWrapper({
  children,
  className,
  contained = true,
}: PageWrapperProps) {
  return (
    <div
      className={cn(
        "w-full px-4 py-6 sm:px-6 lg:px-8",
        contained && "mx-auto max-w-7xl",
        className,
      )}
    >
      {children}
    </div>
  );
}
