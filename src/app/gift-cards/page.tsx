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
            {(() => {
              const selectedIdx = tiers.findIndex((t) => t.amount === Number(amount));
              const selectedTier = selectedIdx >= 0 ? tiers[selectedIdx] : undefined;
              const palette = [
                "from-[#4A2C1D] via-[#6E442D] to-[#2B1810] border-[#D89B74]/50",
                "from-[#111111] via-[#1E1A16] to-[#2D2418] border-brand-gold/50",
                "from-[#2B313D] via-[#40495B] to-[#1B1F27] border-slate-300/40",
                "from-[#0F3126] via-[#194A39] to-[#091F18] border-emerald-300/35",
                "from-[#45121B] via-[#681D2B] to-[#26080E] border-rose-300/40",
                "from-[#1C2A44] via-[#283C61] to-[#111A2B] border-sky-300/35",
              ];
              const label = (selectedTier?.label || "").toLowerCase();
              const previewSurface = label.includes("bronze")
                ? palette[0]
                : label.includes("silver")
                  ? palette[2]
                  : label.includes("emerald")
                    ? palette[3]
                    : label.includes("velvet") || label.includes("ruby")
                      ? palette[4]
                      : label.includes("royal")
                        ? palette[5]
                        : selectedIdx >= 0
                          ? palette[selectedIdx % palette.length]
                          : palette[1];
              return (
                <div
                  className={`relative flex aspect-[1.6/1] flex-col justify-between overflow-hidden rounded-3xl border bg-gradient-to-br p-7 text-brand-ivory shadow-2xl transition-all ${previewSurface}`}
                >
                  <div className="flex items-center justify-between">
                    <FHLogo variant="dark" />
                    <span className="rounded-full border border-brand-gold/40 px-3 py-1 text-[10px] uppercase tracking-widest text-brand-gold">
                      {selectedTier?.label ||
                        (cardType === "digital" ? "E-Gift Card" : "Luxury Box")}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs text-white/65">
                      {recipientName ? `For ${recipientName}` : "For Someone Special"}
                    </p>
                    <p className="mt-1 font-serif text-3xl font-bold text-brand-gold">
                      {formatCurrency(amount || 0)}
                    </p>
                  </div>
                </div>
              );
            })()}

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
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {tiers.map((tier, idx) => {
                    const selected = Number(amount) === tier.amount;
                    const label = (tier.label || "").toLowerCase();
                    const tierStyles = [
                      "from-[#4A2C1D] via-[#6E442D] to-[#2B1810] text-[#FFF5EC]",
                      "from-[#111111] via-[#1E1A16] to-[#2D2418] text-brand-ivory",
                      "from-[#2B313D] via-[#40495B] to-[#1B1F27] text-slate-50",
                      "from-[#0F3126] via-[#194A39] to-[#091F18] text-emerald-50",
                      "from-[#45121B] via-[#681D2B] to-[#26080E] text-rose-50",
                      "from-[#1C2A44] via-[#283C61] to-[#111A2B] text-sky-50",
                    ];
                    const bgClass = label.includes("bronze")
                      ? tierStyles[0]
                      : label.includes("gold")
                        ? tierStyles[1]
                        : label.includes("silver")
                          ? tierStyles[2]
                          : label.includes("emerald")
                            ? tierStyles[3]
                            : label.includes("velvet") || label.includes("ruby")
                              ? tierStyles[4]
                              : label.includes("royal")
                                ? tierStyles[5]
                                : tierStyles[idx % tierStyles.length];
                    return (
                      <button
                        key={tier._id}
                        type="button"
                        onClick={() => setValue("amount", tier.amount)}
                        className={`flex flex-col items-start justify-between rounded-2xl border bg-gradient-to-br p-3.5 text-left transition-all ${bgClass} ${
                          selected
                            ? "border-brand-gold ring-2 ring-brand-gold ring-offset-2 shadow-lg"
                            : "border-white/15 opacity-90 hover:opacity-100"
                        }`}
                      >
                        <span className="rounded-full border border-white/25 bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider">
                          {tier.label || `Tier ${idx + 1}`}
                        </span>
                        <span className="mt-2 font-serif text-lg font-bold text-brand-gold">
                          {formatCurrency(tier.amount)}
                        </span>
                      </button>
                    );
                  })}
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

