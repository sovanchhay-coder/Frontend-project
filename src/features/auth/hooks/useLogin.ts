"use client";

import { useMutation } from "@tanstack/react-query";
import { useAppDispatch } from "@/redux/hooks";
import { setCredentials } from "@/redux/slices/authSlice";
import { authService } from "../services/authService";
import type { LoginInput } from "../types";

/**
 * Login mutation. On success the session is stored in Redux (client state);
 * server data continues to be owned by TanStack Query elsewhere.
 */
export function useLogin() {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: (input: LoginInput) => authService.login(input),
    onSuccess: (data) => {
      dispatch(setCredentials({ user: data.user, token: data.token }));
    },
  });
}
