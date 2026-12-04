"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FHLogo } from "@/components/brand/FHLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useResendOtp, useVerifyEmail } from "@/hooks";
import { getPendingEmail } from "@/utils/auth";
import { verifyEmailSchema, type VerifyEmailFormValues } from "@/validations/auth";

export default function VerifyEmailPage() {
  const router = useRouter();
  const verify = useVerifyEmail();
  const resend = useResendOtp();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<VerifyEmailFormValues>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: { email: "", otp: "" },
  });

  useEffect(() => {
    const pending = getPendingEmail();
    if (pending) setValue("email", pending);
  }, [setValue]);

  const emailValue = watch("email");

  const onSubmit = async (values: VerifyEmailFormValues) => {
    await verify.mutateAsync(values);
    router.push("/login");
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
            <h1 className="font-serif text-2xl font-bold text-brand-black">Verify Email</h1>
            <p className="mt-1 text-xs text-brand-taupe">
              {emailValue
                ? `Enter the 6-digit verification code sent to ${emailValue}.`
                : "Enter the 6-digit verification code sent to your email."}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <input type="hidden" {...register("email")} />

            <div className="space-y-1.5">
              <Label htmlFor="otp">6-Digit OTP</Label>
              <Input
                id="otp"
                maxLength={6}
                placeholder="123456"
                className="text-center text-lg tracking-[0.4em]"
                {...register("otp")}
              />
              {errors.otp && (
                <p className="text-xs text-destructive">{errors.otp.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={verify.isPending}>
              {verify.isPending ? "Verifying..." : "Verify Email"}
            </Button>

            <div className="flex justify-between text-xs">
              <button
                type="button"
                disabled={!emailValue || resend.isPending}
                onClick={() => resend.mutate(emailValue)}
                className="text-brand-taupe underline"
              >
                Resend OTP
              </button>
              <Link href="/login" className="text-brand-black underline">
                Back to Sign In
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

