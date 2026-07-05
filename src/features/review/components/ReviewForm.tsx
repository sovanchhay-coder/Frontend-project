"use client";

export interface ReviewFormProps {
  productId: string;
  onSubmitted?: () => void;
}

/** Placeholder — review form built in the reviews milestone. */
export function ReviewForm(_props: ReviewFormProps) {
  return <form data-component="ReviewForm" />;
}
