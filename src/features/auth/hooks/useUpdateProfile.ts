"use client";

import { useMutation } from "@tanstack/react-query";
import { useAppDispatch } from "@/redux/hooks";
import { updateUser } from "@/redux/slices/authSlice";
import { toast } from "@/lib/toast";
import { authService } from "../services/authService";
import type { UpdateProfileInput } from "../types";

/** Update basic profile fields (name, phone, address). */
export function useUpdateProfile() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: (input: UpdateProfileInput) =>
      authService.updateProfile(input),
    onSuccess: (response) => {
      dispatch(updateUser(response.user));
      toast.success("Profile updated");
    },
    onError: (error: Error) => {
      toast.error(error.message ?? "Failed to update profile.");
    },
  });
}
