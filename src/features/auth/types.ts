import type { AuthUser } from "@/redux/slices/authSlice";

export type { AuthUser };

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
}

export interface ForgotPasswordInput {
  email: string;
}

export interface ResetPasswordInput {
  token: string;
  password: string;
}

export type OtpPurpose = "email_change" | "password_change";

export interface OtpGenerateInput {
  purpose: OtpPurpose;
  destination: string;
}

export interface OtpVerifyInput {
  purpose: OtpPurpose;
  code: string;
}

export interface OtpChallenge {
  challengeId: string;
  expiresAt: string;
}

export interface UpdateProfileInput {
  email: string;
  name?: string;
  phone?: string;
  address?: string;
}

export interface ChangeEmailInput {
  currentEmail: string;
  newEmail: string;
  code: string;
}

export interface ChangePasswordInput {
  email: string;
  currentPassword: string;
  newPassword: string;
  code: string;
}
