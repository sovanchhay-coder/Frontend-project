"use client";

import { useMutation } from "@tanstack/react-query";
import { authService } from "../services/authService";
import type { OtpGenerateInput, OtpVerifyInput } from "../types";

/** Generate + verify OTP for sensitive profile changes (email/password). */
export function useOtpVerify() {
  const generate = useMutation({
    mutationFn: (input: OtpGenerateInput) => authService.generateOtp(input),
  });
  const verify = useMutation({
    mutationFn: (input: OtpVerifyInput) => authService.verifyOtp(input),
  });
  return { generate, verify };
}
