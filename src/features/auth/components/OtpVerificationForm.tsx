"use client";

import type { OtpPurpose } from "../types";

export interface OtpVerificationFormProps {
  purpose: OtpPurpose;
  onVerified: () => void;
}

/** Placeholder — OTP verification form built in the authentication milestone. */
export function OtpVerificationForm(_props: OtpVerificationFormProps) {
  return <form data-component="OtpVerificationForm" />;
}
