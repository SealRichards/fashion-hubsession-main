"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Gift } from "lucide-react";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { FHLogo } from "@/components/brand/FHLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CustomSelect } from "@/components/ui/custom-select";
import { CustomDatePicker } from "@/components/ui/custom-date-picker";
import { useGiftCardTiers, usePurchaseGiftCard } from "@/hooks";
import { formatCurrency } from "@/utils/formatters";
import { giftCardSchema, type GiftCardFormValues } from "@/validations/store";

export default function GiftCardsPage() {
  const purchaseGiftCard = usePurchaseGiftCard();
  const { data: tiers = [], isLoading: tiersLoading } = useGiftCardTiers();
  const [issuedCode, setIssuedCode] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<GiftCardFormValues>({
    resolver: zodResolver(giftCardSchema),
    defaultValues: {
      amount: 0,
      cardType: "digital",
      paymentMethod: "paystack",
      message: "Wishing you timeless style and elegance.",
    },
  });

  useEffect(() => {
    const firstTier = tiers[0];
    if (firstTier && !watch("amount")) {
      setValue("amount", firstTier.amount);
    }
  }, [tiers, setValue, watch]);

  const amount = watch("amount");
  const cardType = watch("cardType");
  const recipientName = watch("recipientName");

  const onSubmit = async (values: GiftCardFormValues) => {
    const res = await purchaseGiftCard.mutateAsync({
      ...values,
      paymentMethod: "paystack",
      callbackUrl:
        typeof window !== "undefined"
          ? `${window.location.origin}/checkout/verify?type=gift-card`
          : undefined,
    });
    setIssuedCode(res.data.giftCard.code);
    if (res.data.payment?.authorizationUrl) {
      window.location.href = res.data.payment.authorizationUrl;
    }
  };

  return (
    <StorefrontLayout>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-taupe">
            Luxury Gifting
          </p>
          <h1 className="font-serif text-4xl font-bold sm:text-5xl">
            Fashion Hubsession Gift Cards
          </h1>
          <p className="text-sm text-brand-taupe">
            Share timeless Nigerian craftsmanship. Choose an instant E-Gift Card or a luxury boxed physical card.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Live Luxury Card Preview */}
          <div className="space-y-6 lg:col-span-5">
            <div className="relative flex aspect-[1.6/1] flex-col justify-between overflow-hidden rounded-3xl border border-brand-gold/50 bg-brand-black p-7 text-brand-ivory shadow-2xl">
              <div className="flex items-center justify-between">
                <FHLogo variant="dark" />
                <span className="rounded-full border border-brand-gold/40 px-3 py-1 text-[10px] uppercase tracking-widest text-brand-gold">
                  {cardType === "digital" ? "E-Gift Card" : "Luxury Box"}
                </span>
              </div>

              <div>
                <p className="text-xs text-white/60">
                  {recipientName ? `For ${recipientName}` : "For Someone Special"}
                </p>
                <p className="mt-1 font-serif text-3xl font-bold text-brand-gold">
                  {formatCurrency(amount || 0)}
                </p>
              </div>
            </div>

            {issuedCode && (
              <div className="rounded-2xl border border-brand-gold bg-white p-5 text-sm">
                <p className="font-semibold">Gift Card Reserved!</p>
                <p className="mt-1 font-mono text-lg font-bold text-brand-black">
                  {issuedCode}
                </p>
              </div>
            )}
          </div>

          {/* Gift Card Builder Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 rounded-3xl border border-brand-black/10 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-2">
              <Label>Select Amount (NGN)</Label>
              {tiersLoading ? (
                <p className="text-xs text-brand-taupe">Loading available gift card amounts...</p>
              ) : tiers.length === 0 ? (
                <p className="rounded-xl border border-amber-300/60 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                  No gift card amounts have been published by the admin yet.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {tiers.map((tier) => (
                    <button
                      key={tier._id}
                      type="button"
                      onClick={() => setValue("amount", tier.amount)}
                      className={`rounded-xl border py-2.5 px-2 text-xs font-semibold transition-colors ${
                        Number(amount) === tier.amount
                          ? "border-brand-black bg-brand-black text-brand-ivory"
                          : "border-brand-black/15 hover:bg-brand-ivory/50"
                      }`}
                    >
                      {formatCurrency(tier.amount)}
                      {tier.label ? ` · ${tier.label}` : ""}
                    </button>
                  ))}
                </div>
              )}
              {errors.amount && (
                <p className="text-xs text-destructive">{errors.amount.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Format</Label>
                <CustomSelect
                  value={watch("cardType") || "digital"}
                  onValueChange={(val) =>
                    setValue("cardType", val as "digital" | "physical")
                  }
                  options={[
                    { value: "digital", label: "Digital E-Gift Card" },
                    { value: "physical", label: "Physical Gift Box" },
                  ]}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Delivery Date (Optional)</Label>
                <CustomDatePicker
                  value={watch("deliveryDate") || ""}
                  onValueChange={(val) => setValue("deliveryDate", val)}
                  placeholder="Select delivery date"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Recipient Name</Label>
                <Input placeholder="Amara Okafor" {...register("recipientName")} />
                {errors.recipientName && (
                  <p className="text-xs text-destructive">{errors.recipientName.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label>Recipient Email</Label>
                <Input type="email" placeholder="amara@example.com" {...register("recipientEmail")} />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Your Name</Label>
                <Input placeholder="Omodunni" {...register("senderName")} />
              </div>
              <div className="space-y-1.5">
                <Label>Your Email</Label>
                <Input type="email" placeholder="you@example.com" {...register("senderEmail")} />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Personal Message</Label>
              <Textarea rows={3} {...register("message")} />
            </div>

            <div className="space-y-1.5">
              <Label>Payment & Activation Method</Label>
              <CustomSelect
                value="paystack"
                onValueChange={() => setValue("paymentMethod", "paystack")}
                options={[
                  {
                    value: "paystack",
                    label: "Paystack Online Payment (Instant Activation)",
                  },
                ]}
              />
              <p className="text-[11px] text-brand-taupe">
                Recipient must be a registered Fashion Hubsession user. Gift cards never expire until their balance reaches ₦0.
              </p>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                size="lg"
                className="w-full gap-2"
                disabled={purchaseGiftCard.isPending || tiers.length === 0 || !amount}
              >
                <Gift className="h-4 w-4 text-brand-gold" />
                {purchaseGiftCard.isPending
                  ? "Redirecting to Paystack..."
                  : "Purchase & Activate via Paystack"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </StorefrontLayout>
  );
}

