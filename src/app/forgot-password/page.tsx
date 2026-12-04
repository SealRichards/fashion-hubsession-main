"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FHLogo } from "@/components/brand/FHLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForgotPassword } from "@/hooks";
import { forgotPasswordSchema, type ForgotPasswordFormValues } from "@/validations/auth";

export default function ForgotPasswordPage() {
  const mutation = useForgotPassword();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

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
            <h1 className="font-serif text-2xl font-bold text-brand-black">Forgot Password</h1>
            <p className="mt-1 text-xs text-brand-taupe">
              Enter your email to receive a password recovery link.
            </p>
          </div>

          <form
            onSubmit={handleSubmit((vals) => mutation.mutateAsync(vals))}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" {...register("email")} />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={mutation.isPending}>
              {mutation.isPending ? "Sending..." : "Send Reset Link"}
            </Button>
          </form>

          <p className="text-center text-xs">
            <Link href="/login" className="text-brand-black underline">
              Back to Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

