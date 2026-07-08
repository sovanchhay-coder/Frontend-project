import { apiClient } from "@/services/api/axiosInstance";
import { ENDPOINTS } from "@/services/api/endpoints";
import { registerMock } from "@/services/api/mockAdapter";
import usersData from "@/mock/users.json";
import type { AuthUser } from "@/redux/slices/authSlice";
import type {
  AuthResponse,
  ChangeEmailInput,
  ChangePasswordInput,
  ForgotPasswordInput,
  LoginInput,
  OtpChallenge,
  OtpGenerateInput,
  OtpVerifyInput,
  RegisterInput,
  ResetPasswordInput,
  UpdateProfileInput,
} from "../types";

interface MockUser extends AuthUser {
  blocked: boolean;
}

const DEFAULT_PASSWORD = "password123";

/** In-memory registered users for the mock auth flow. */
const registeredUsers: MockUser[] = (usersData as unknown as MockUser[]).map(
  (u) => ({ ...u }),
);

/** In-memory password store keyed by user id. TODO: replace with backend. */
const passwordStore: Record<string, string> = Object.fromEntries(
  registeredUsers.map((u) => [u.id, DEFAULT_PASSWORD]),
);

function findUserByEmail(email: string) {
  return registeredUsers.find(
    (u) => u.email.toLowerCase() === email.toLowerCase(),
  );
}

function createToken(user: AuthUser): string {
  return `mock-jwt-${user.id}-${Date.now()}`;
}

registerMock("POST", ENDPOINTS.auth.login, (ctx) => {
  const body = ctx.body as LoginInput;
  const user = findUserByEmail(body.email);
  if (!user) {
    return {
      status: 401,
      data: { message: "Invalid email or password.", status: 401 },
    };
  }
  if (passwordStore[user.id] !== body.password) {
    return {
      status: 401,
      data: { message: "Invalid email or password.", status: 401 },
    };
  }
  if (user.blocked) {
    return {
      status: 403,
      data: { message: "Account has been blocked.", status: 403 },
    };
  }
  const response: AuthResponse = { user, token: createToken(user) };
  return { data: response };
});

registerMock("POST", ENDPOINTS.auth.register, (ctx) => {
  const body = ctx.body as RegisterInput;
  if (findUserByEmail(body.email)) {
    return {
      status: 409,
      data: { message: "An account with this email already exists.", status: 409 },
    };
  }
  const newUser: MockUser = {
    id: `user-${Date.now()}`,
    name: body.name,
    email: body.email,
    phone: body.phone,
    role: "user",
    avatarUrl: "/assets/images/avatars/default.png",
    blocked: false,
  };
  registeredUsers.push(newUser);
  passwordStore[newUser.id] = body.password;
  const response: AuthResponse = { user: newUser, token: createToken(newUser) };
  return { data: response };
});

registerMock("POST", ENDPOINTS.auth.logout, () => ({
  data: { success: true },
}));

registerMock("POST", ENDPOINTS.auth.forgotPassword, (ctx) => {
  const body = ctx.body as ForgotPasswordInput;
  if (!findUserByEmail(body.email)) {
    return {
      status: 404,
      data: { message: "No account found with this email.", status: 404 },
    };
  }
  return { data: { success: true } };
});

registerMock("POST", ENDPOINTS.auth.resetPassword, (ctx) => {
  const body = ctx.body as ResetPasswordInput;
  if (!body.token || !body.password || body.password.length < 8) {
    return {
      status: 400,
      data: { message: "Invalid reset request.", status: 400 },
    };
  }
  return { data: { success: true } };
});

registerMock("POST", ENDPOINTS.auth.otpGenerate, () => {
  const challenge: OtpChallenge = {
    challengeId: `challenge-${Date.now()}`,
    expiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
  };
  return { data: challenge };
});

registerMock("POST", ENDPOINTS.auth.otpVerify, (ctx) => {
  const body = ctx.body as OtpVerifyInput;
  const isValid = body.code === "123456";
  if (!isValid) {
    return {
      status: 400,
      data: { message: "Invalid or expired verification code.", status: 400 },
    };
  }
  return { data: { verified: true } };
});

registerMock("PATCH", ENDPOINTS.auth.updateProfile, (ctx) => {
  const body = ctx.body as UpdateProfileInput;
  const user = findUserByEmail(body.email);
  if (!user) {
    return {
      status: 404,
      data: { message: "User not found.", status: 404 },
    };
  }
  user.name = body.name ?? user.name;
  user.phone = body.phone ?? user.phone;
  user.address = body.address ?? user.address;
  return { data: { user } };
});

registerMock("PATCH", ENDPOINTS.auth.changeEmail, (ctx) => {
  const body = ctx.body as ChangeEmailInput;
  const user = findUserByEmail(body.currentEmail);
  if (!user) {
    return {
      status: 404,
      data: { message: "User not found.", status: 404 },
    };
  }
  if (body.code !== "123456") {
    return {
      status: 400,
      data: { message: "Invalid or expired verification code.", status: 400 },
    };
  }
  if (findUserByEmail(body.newEmail)) {
    return {
      status: 409,
      data: { message: "An account with this email already exists.", status: 409 },
    };
  }
  user.email = body.newEmail;
  return { data: { user } };
});

registerMock("PATCH", ENDPOINTS.auth.changePassword, (ctx) => {
  const body = ctx.body as ChangePasswordInput;
  const user = findUserByEmail(body.email);
  if (!user) {
    return {
      status: 404,
      data: { message: "User not found.", status: 404 },
    };
  }
  if (passwordStore[user.id] !== body.currentPassword) {
    return {
      status: 401,
      data: { message: "Current password is incorrect.", status: 401 },
    };
  }
  if (body.code !== "123456") {
    return {
      status: 400,
      data: { message: "Invalid or expired verification code.", status: 400 },
    };
  }
  passwordStore[user.id] = body.newPassword;
  return { data: { success: true } };
});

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
  updateProfile: (input: UpdateProfileInput) =>
    apiClient.patch<{ user: AuthUser }>(ENDPOINTS.auth.updateProfile, input),
  changeEmail: (input: ChangeEmailInput) =>
    apiClient.patch<{ user: AuthUser }>(ENDPOINTS.auth.changeEmail, input),
  changePassword: (input: ChangePasswordInput) =>
    apiClient.patch<{ success: boolean }>(ENDPOINTS.auth.changePassword, input),
};
