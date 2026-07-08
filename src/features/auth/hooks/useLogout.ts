"use client";

import { useAppDispatch } from "@/redux/hooks";
import { logout as logoutAction } from "@/redux/slices/authSlice";
import { clearSessionCookie } from "@/lib/sessionCookie";
import { toast } from "@/lib/toast";

/** Clears Redux auth state and the middleware session cookie. */
export function useLogout() {
  const dispatch = useAppDispatch();

  const logout = () => {
    dispatch(logoutAction());
    clearSessionCookie();
    toast.success("Signed out successfully");
  };

  return logout;
}
