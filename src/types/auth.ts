import type { CloudinaryAsset, MongoEntity } from "./common";

export type UserRole = "user" | "admin";

export type StoreUser = MongoEntity & {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  address: string;
  avatar: CloudinaryAsset;
  role: UserRole;
  isVerified: boolean;
};

export type RegisterPayload = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNumber?: string;
  address?: string;
  avatar?: File | null;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type VerifyEmailPayload = {
  email: string;
  otp: string;
};

export type ForgotPasswordPayload = {
  email: string;
};

export type ResetPasswordPayload = {
  token: string;
  password: string;
};

export type UpdateProfilePayload = {
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  address?: string;
  avatar?: File | null;
};

export type ChangePasswordPayload = {
  currentPassword: string;
  newPassword: string;
};

