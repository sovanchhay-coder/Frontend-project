"use client";

import { useMutation } from "@tanstack/react-query";
import { useAppDispatch } from "@/redux/hooks";
import { updateUser } from "@/redux/slices/authSlice";
import { toast } from "@/lib/toast";
import { authService } from "../services/authService";
import type { ChangeEmailInput } from "../types";

/** Change email after OTP verification. */
export function useChangeEmail() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: (input: ChangeEmailInput) => authService.changeEmail(input),
    onSuccess: (response) => {
      dispatch(updateUser(response.user));
      toast.success("Email updated successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message ?? "Failed to update email.");
    },
  });
}
