"use client";

import { useMutation } from "@tanstack/react-query";
import { useAppDispatch } from "@/redux/hooks";
import { setCredentials } from "@/redux/slices/authSlice";
import { setSessionCookie } from "@/lib/sessionCookie";
import { toast } from "@/lib/toast";
import { authService } from "../services/authService";
import type { RegisterInput } from "../types";

/**
 * Register mutation. On success the new session is stored in Redux and the
 * role-based `svc_session` cookie is set so middleware can enforce access.
 */
export function useRegister() {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: (input: RegisterInput) => authService.register(input),
    onSuccess: (data) => {
      dispatch(setCredentials({ user: data.user, token: data.token }));
      setSessionCookie(data.user.role);
      toast.success("Account created successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message ?? "Registration failed. Please try again.");
    },
  });
}
