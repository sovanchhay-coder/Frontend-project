"use client";

import { useMutation } from "@tanstack/react-query";
import { authService } from "../services/authService";
import type { ForgotPasswordInput } from "../types";

/**
 * Forgot-password mutation. The mock backend validates the email and returns
 * a success flag; no real email is sent.
 */
export function useForgotPassword() {
  return useMutation({
    mutationFn: (input: ForgotPasswordInput) =>
      authService.forgotPassword(input),
  });
}
