import { apiClient } from "@/services/api/axiosInstance";
import { ENDPOINTS } from "@/services/api/endpoints";
import type {
  AuthResponse,
  ForgotPasswordInput,
  LoginInput,
  OtpChallenge,
  OtpGenerateInput,
  OtpVerifyInput,
  RegisterInput,
  ResetPasswordInput,
} from "../types";

/**
 * Auth service — single entry point for authentication and the mocked OTP
 * flow. UI/hooks call these; they never touch Axios directly.
 */
export const authService = {
  login: (input: LoginInput) =>
    apiClient.post<AuthResponse>(ENDPOINTS.auth.login, input),
  register: (input: RegisterInput) =>
    apiClient.post<AuthResponse>(ENDPOINTS.auth.register, input),
  logout: () => apiClient.post<{ success: boolean }>(ENDPOINTS.auth.logout),
  forgotPassword: (input: ForgotPasswordInput) =>
    apiClient.post<{ success: boolean }>(ENDPOINTS.auth.forgotPassword, input),
  resetPassword: (input: ResetPasswordInput) =>
    apiClient.post<{ success: boolean }>(ENDPOINTS.auth.resetPassword, input),
  generateOtp: (input: OtpGenerateInput) =>
    apiClient.post<OtpChallenge>(ENDPOINTS.auth.otpGenerate, input),
  verifyOtp: (input: OtpVerifyInput) =>
    apiClient.post<{ verified: boolean }>(ENDPOINTS.auth.otpVerify, input),
};
