"use client";

import type { Review } from "../types";

export interface ReviewListProps {
  reviews: Review[];
}

/** Placeholder — review list built in the reviews milestone. */
export function ReviewList(_props: ReviewListProps) {
  return <div data-component="ReviewList" />;
}
