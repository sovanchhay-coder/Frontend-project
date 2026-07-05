"use client";

import type { ReactNode } from "react";

export interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}

/** Placeholder — labeled form field wrapper built in the forms milestone. */
export function FormField(_props: FormFieldProps) {
  return <div data-component="FormField" />;
}
