"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FHLogo } from "@/components/brand/FHLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { useLoginUser } from "@/hooks";
import { loginSchema, type LoginFormValues } from "@/validations/auth";

export default function LoginPage() {
  const router = useRouter();
  const login = useLoginUser();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    await login.mutateAsync(values);
    router.replace("/account");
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
            <h1 className="font-serif text-2xl font-bold text-brand-black">Sign In</h1>
            <p className="mt-1 text-xs text-brand-taupe">
              Access your Fashion Hubsession orders, wishlist, and VIP profile.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" {...register("email")} />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="/forgot-password" className="text-xs text-brand-taupe underline">
                  Forgot password?
                </Link>
              </div>
              <PasswordInput id="password" {...register("password")} />
              {errors.password && (
                <p className="text-xs text-destructive">{errors.password.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={login.isPending}>
              {login.isPending ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <p className="text-center text-xs text-brand-taupe">
            New to Fashion Hubsession?{" "}
            <Link href="/register" className="font-semibold text-brand-black underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

