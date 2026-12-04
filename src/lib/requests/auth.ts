import { apiClient } from "@/lib/apiClient";
import type {
  ApiDataResponse,
  ApiResponse,
  ChangePasswordPayload,
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  StoreUser,
  UpdateProfilePayload,
  VerifyEmailPayload,
} from "@/types";

export const authRequests = {
  register: (payload: RegisterPayload) => {
    const fd = new FormData();
    fd.append("firstName", payload.firstName);
    fd.append("lastName", payload.lastName);
    fd.append("email", payload.email);
    fd.append("password", payload.password);
    if (payload.phoneNumber) fd.append("phoneNumber", payload.phoneNumber);
    if (payload.address) fd.append("address", payload.address);
    if (payload.avatar) fd.append("avatar", payload.avatar);
    return apiClient.post<ApiResponse, FormData>(
      "/users/register",
      fd,
      "Registration failed",
      { headers: { "Content-Type": "multipart/form-data" } },
    );
  },

  verifyEmail: (payload: VerifyEmailPayload) =>
    apiClient.post<ApiResponse, VerifyEmailPayload>(
      "/users/verify-email",
      payload,
      "Invalid or expired OTP",
    ),

  resendOtp: (email: string) =>
    apiClient.post<ApiResponse, { email: string }>(
      "/users/resend-otp",
      { email },
      "Failed to resend OTP",
    ),

  login: (payload: LoginPayload) =>
    apiClient.post<ApiDataResponse<string>, LoginPayload>(
      "/users/login",
      payload,
      "Invalid email or password",
    ),

  forgotPassword: (payload: ForgotPasswordPayload) =>
    apiClient.post<ApiResponse, ForgotPasswordPayload>(
      "/users/forgot-password",
      payload,
      "Failed to send reset link",
    ),

  resetPassword: ({ token, password }: ResetPasswordPayload) =>
    apiClient.post<ApiResponse, { password: string }>(
      `/users/reset-password/${token}`,
      { password },
      "Failed to reset password",
    ),

  getLoggedInUser: () =>
    apiClient.get<ApiDataResponse<StoreUser>>(
      "/users/get-logged-in-user",
      "Failed to load account",
    ),

  updateProfile: (payload: UpdateProfilePayload) => {
    const fd = new FormData();
    fd.append("firstName", payload.firstName);
    fd.append("lastName", payload.lastName);
    if (payload.phoneNumber !== undefined) fd.append("phoneNumber", payload.phoneNumber);
    if (payload.address !== undefined) fd.append("address", payload.address);
    if (payload.avatar) fd.append("avatar", payload.avatar);
    return apiClient.put<ApiDataResponse<StoreUser>, FormData>(
      "/profile/update",
      fd,
      "Failed to update profile",
      { headers: { "Content-Type": "multipart/form-data" } },
    );
  },

  changePassword: (payload: ChangePasswordPayload) =>
    apiClient.put<ApiResponse, ChangePasswordPayload>(
      "/profile/change-password",
      payload,
      "Failed to change password",
    ),
};

