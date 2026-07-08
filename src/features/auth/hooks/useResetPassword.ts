"use client";

import { useMutation } from "@tanstack/react-query";
import { authService } from "../services/authService";
import type { ResetPasswordInput } from "../types";

/**
 * Reset-password mutation. The mock backend accepts any non-empty token and
 * a password of at least 8 characters.
 */
export function useResetPassword() {
  return useMutation({
    mutationFn: (input: ResetPasswordInput) => authService.resetPassword(input),
  });
}
