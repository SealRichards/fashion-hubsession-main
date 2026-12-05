"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CustomSelect } from "@/components/ui/custom-select";
import { useCartStore } from "@/store/useCartStore";
import { useCreateOrder, useDeliveryZones, useLoggedInUser } from "@/hooks";
import { storeRequests } from "@/lib/requests";
import { formatCurrency } from "@/utils/formatters";
import { checkoutSchema, type CheckoutFormValues } from "@/validations/store";
import { toast } from "sonner";

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const { data: user } = useLoggedInUser();
  const { data: zones = [] } = useDeliveryZones();
  const createOrder = useCreateOrder();

  const [deliveryFee, setDeliveryFee] = useState(0);
  const [discountPct, setDiscountPct] = useState(0);
  const [appliedCode, setAppliedCode] = useState("");
  const [giftCardBalance, setGiftCardBalance] = useState(0);
  const [appliedGiftCardCode, setAppliedGiftCardCode] = useState("");
  const [completedWhatsappUrl, setCompletedWhatsappUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      country: "Nigeria",
      state: "Lagos",
      paymentMethod: "paystack",
    },
  });

  useEffect(() => {
    if (user) {
      setValue("customerName", `${user.firstName} ${user.lastName}`.trim());
      setValue("email", user.email);
      if (user.phoneNumber) setValue("phone", user.phoneNumber);
      if (user.address) setValue("address", user.address);
    }
  }, [user, setValue]);

  const country = watch("country");
  const state = watch("state");
  const discountInput = watch("discountCode");
  const giftCardInput = watch("giftCardCode");

  useEffect(() => {
    const zone = zones.find(
      (z) => z.country.toLowerCase() === (country || "").trim().toLowerCase(),
    );
    if (!zone) {
      setDeliveryFee(0);
      return;
    }
    const st = zone.states.find(
      (s) => s.state.toLowerCase() === (state || "").trim().toLowerCase(),
    );
    setDeliveryFee(st ? st.fee : zone.states[0]?.fee ?? 0);
  }, [country, state, zones]);

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const discountAmount = Math.round((subtotal * discountPct) / 100);
  const totalBeforeGiftCard = Math.max(0, subtotal - discountAmount + deliveryFee);
  const giftCardCredit = Math.min(giftCardBalance, totalBeforeGiftCard);
  const total = Math.max(0, totalBeforeGiftCard - giftCardCredit);

  const applyPromo = async () => {
    if (!discountInput?.trim()) return;
    try {
      const res = await storeRequests.validateDiscount(discountInput.trim());
      setDiscountPct(res.data.discountPercentage);
      setAppliedCode(res.data.discountCode);
      toast.success(`${res.data.discountPercentage}% discount applied!`);
    } catch {
      setDiscountPct(0);
      setAppliedCode("");
    }
  };

  const applyGiftCard = async () => {
    if (!giftCardInput?.trim()) return;
    try {
      const res = await storeRequests.validateGiftCard(giftCardInput.trim());
      setGiftCardBalance(res.data.balance);
      setAppliedGiftCardCode(res.data.code);
      toast.success(
        `Gift card ${res.data.code} applied (${formatCurrency(res.data.balance)} available)!`,
      );
    } catch {
      setGiftCardBalance(0);
      setAppliedGiftCardCode("");
    }
  };

  const onSubmit = async (values: CheckoutFormValues) => {
    if (!user) {
      toast.error("Please sign in to complete your order.");
      return;
    }
    const res = await createOrder.mutateAsync({
      products: items.map((i) => ({
        _id: i.id,
        quantity: i.quantity,
        color: i.color,
        size: i.size,
      })),
      customerName: values.customerName,
      email: values.email,
      phone: values.phone,
      address: values.address,
      city: values.city,
      state: values.state,
      country: values.country,
      additionalInfo: values.additionalInfo,
      discountCode: appliedCode || values.discountCode,
      giftCardCode: appliedGiftCardCode || values.giftCardCode,
      paymentMethod: values.paymentMethod,
      orderChannel: values.paymentMethod === "whatsapp" ? "whatsapp" : "online",
      callbackUrl:
        typeof window !== "undefined"
          ? `${window.location.origin}/checkout/verify`
          : undefined,
    });

    clearCart();

    if (res.data.payment?.provider === "gift_card") {
      toast.success("Order paid in full with your Fashion Hubsession Gift Card!");
      window.location.href = "/account";
      return;
    }

    if (res.data.payment?.authorizationUrl) {
      window.location.href = res.data.payment.authorizationUrl;
      return;
    }

    if (res.data.whatsappOrderUrl) {
      setCompletedWhatsappUrl(res.data.whatsappOrderUrl);
      toast.success("Order created! Continue on WhatsApp or Track Order.");
    }
  };

  return (
    <StorefrontLayout>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-taupe">
            Fashion Hubsession Checkout
          </p>
          <h1 className="mt-1 font-serif text-4xl font-bold">Complete Your Order</h1>
        </div>

        {completedWhatsappUrl ? (
          <div className="rounded-3xl border border-brand-gold bg-white p-8 text-center space-y-4">
            <h2 className="font-serif text-2xl font-bold">Order Received!</h2>
            <p className="text-sm text-brand-taupe">
              Your order has been recorded. Complete payment or concierge confirmation below.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild>
                <a href={completedWhatsappUrl} target="_blank" rel="noreferrer">
                  Continue on WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline">
                <Link href="/account">View My Orders</Link>
              </Button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-3xl border border-brand-black/10 bg-white p-12 text-center space-y-4">
            <h2 className="font-serif text-2xl font-bold">Your bag is empty</h2>
            <Button asChild>
              <Link href="/shop">Return to Shop</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Shipping & Payment Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-5 rounded-3xl border border-brand-black/10 bg-white p-6 sm:p-8 lg:col-span-7"
            >
              {!user && (
                <div className="rounded-2xl border border-brand-gold/40 bg-brand-ivory/60 p-4 text-xs flex items-center justify-between">
                  <span>Please sign in to place your order and track delivery.</span>
                  <Button asChild size="sm">
                    <Link href="/login">Sign In</Link>
                  </Button>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Full Name</Label>
                  <Input {...register("customerName")} />
                  {errors.customerName && (
                    <p className="text-xs text-destructive">{errors.customerName.message}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label>Email Address</Label>
                  <Input type="email" {...register("email")} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Phone / WhatsApp</Label>
                  <Input placeholder="08021175935" {...register("phone")} />
                </div>
                <div className="space-y-1.5">
                  <Label>Country</Label>
                  <Input {...register("country")} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>State / Region</Label>
                  <Input placeholder="Lagos, Abuja..." {...register("state")} />
                </div>
                <div className="space-y-1.5">
                  <Label>City</Label>
                  <Input placeholder="Victoria Island" {...register("city")} />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Street Address</Label>
                <Input placeholder="12 Sanusi Fafunwa Street" {...register("address")} />
              </div>

              <div className="space-y-1.5">
                <Label>Payment Method</Label>
                <CustomSelect
                  value={watch("paymentMethod") || "paystack"}
                  onValueChange={(val) =>
                    setValue("paymentMethod", val as "paystack" | "whatsapp")
                  }
                  options={[
                    { value: "paystack", label: "Paystack (Cards, Transfer, USSD)" },
                    { value: "whatsapp", label: "Order via WhatsApp Concierge" },
                  ]}
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={createOrder.isPending}
              >
                {createOrder.isPending
                  ? "Processing..."
                  : `Place Order · ${formatCurrency(total)}`}
              </Button>
            </form>

            {/* Summary */}
            <div className="space-y-5 rounded-3xl bg-[#1A1816] p-6 sm:p-8 text-brand-ivory lg:col-span-5 h-fit">
              <h2 className="font-serif text-2xl font-bold">Order Summary</h2>
              <div className="space-y-3 border-b border-white/10 pb-4">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.color || ""}-${item.size || ""}`}
                    className="flex items-center justify-between text-xs"
                  >
                    <span>
                      {item.productName} × {item.quantity}
                    </span>
                    <span className="font-semibold">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <Input
                  placeholder="Promo code"
                  className="bg-white text-brand-black"
                  {...register("discountCode")}
                />
                <Button type="button" variant="gold" onClick={applyPromo}>
                  Apply
                </Button>
              </div>

              <div className="flex gap-2">
                <Input
                  placeholder="Gift card code (FH-GIFT-...)"
                  className="bg-white text-brand-black"
                  {...register("giftCardCode")}
                />
                <Button type="button" variant="ivory" onClick={applyGiftCard}>
                  Redeem
                </Button>
              </div>

              <div className="space-y-2 text-xs text-white/75">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-brand-gold">
                    <span>Discount ({appliedCode})</span>
                    <span>-{formatCurrency(discountAmount)}</span>
                  </div>
                )}
                {giftCardCredit > 0 && (
                  <div className="flex justify-between text-emerald-300">
                    <span>Gift Card ({appliedGiftCardCode})</span>
                    <span>-{formatCurrency(giftCardCredit)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping ({state || country})</span>
                  <span>{formatCurrency(deliveryFee)}</span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-3 text-base font-bold text-white">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </StorefrontLayout>
  );
}
