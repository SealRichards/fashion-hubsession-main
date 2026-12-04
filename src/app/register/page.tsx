"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Camera } from "lucide-react";
import { FHLogo } from "@/components/brand/FHLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { FileUploadField } from "@/components/ui/file-upload-field";
import { useRegisterUser } from "@/hooks";
import { setPendingEmail } from "@/utils/auth";
import { registerSchema, type RegisterFormValues } from "@/validations/auth";

export default function RegisterPage() {
  const router = useRouter();
  const registerUser = useRegisterUser();
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (values: RegisterFormValues) => {
    await registerUser.mutateAsync({ ...values, avatar: avatarFile });
    setPendingEmail(values.email);
    router.push("/verify-email");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-black px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-center">
          <Link href="/">
            <FHLogo variant="dark" />
          </Link>
        </div>

        <div className="rounded-3xl border border-brand-gold/30 bg-brand-ivory p-8 shadow-2xl space-y-6">
          <div>
            <h1 className="font-serif text-2xl font-bold text-brand-black">Create Account</h1>
            <p className="mt-1 text-xs text-brand-taupe">
              Join Fashion Hubsession for faster checkout and order tracking.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Profile Picture Upload */}
            <div className="flex items-center gap-4">
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-brand-gold/40 bg-white">
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt="Profile preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Camera className="h-6 w-6 text-brand-taupe" />
                )}
              </div>
              <div className="space-y-1 flex-1">
                <Label htmlFor="avatar">Profile Picture (optional)</Label>
                <FileUploadField
                  id="avatar"
                  accept="image/*"
                  previewUrl={avatarPreview}
                  fileName={avatarFile?.name}
                  placeholder="Upload profile photo"
                  helperText="PNG, JPG or WEBP"
                  onFilesSelected={(files) => {
                    const file = files[0] ?? null;
                    setAvatarFile(file);
                    setAvatarPreview(file ? URL.createObjectURL(file) : null);
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" {...register("firstName")} />
                {errors.firstName && (
                  <p className="text-xs text-destructive">{errors.firstName.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" {...register("lastName")} />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" {...register("email")} />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phoneNumber">Phone / WhatsApp</Label>
              <Input id="phoneNumber" placeholder="08021175935" {...register("phoneNumber")} />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <PasswordInput id="password" {...register("password")} />
              {errors.password && (
                <p className="text-xs text-destructive">{errors.password.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={registerUser.isPending}>
              {registerUser.isPending ? "Creating Account..." : "Create Account"}
            </Button>
          </form>

          <p className="text-center text-xs text-brand-taupe">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-brand-black underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
