"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Gift, Truck } from "lucide-react";
import { toast } from "sonner";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CustomSelect } from "@/components/ui/custom-select";
import { InfoPopover } from "@/components/ui/info-popover";
import { useCartStore } from "@/store/useCartStore";
import { useCreateOrder, useDeliveryZones, useLoggedInUser } from "@/hooks";
import { storeRequests } from "@/lib/requests";
import { formatCurrency } from "@/utils/formatters";
import { checkoutSchema, type CheckoutFormValues } from "@/validations/store";

function toTitleCase(value: string): string {
  return value
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const { data: user } = useLoggedInUser();
  const { data: zones = [], isLoading: loadingZones } = useDeliveryZones();
  const createOrder = useCreateOrder();

  const [deliveryFee, setDeliveryFee] = useState(0);
  const [selectedEta, setSelectedEta] = useState("");
  const [discountPct, setDiscountPct] = useState(0);
  const [appliedCode, setAppliedCode] = useState("");
  const [giftCardBalance, setGiftCardBalance] = useState(0);
  const [appliedGiftCardCode, setAppliedGiftCardCode] = useState("");
  const [giftCardError, setGiftCardError] = useState<string | null>(null);
  const [completedWhatsappUrl, setCompletedWhatsappUrl] = useState<string | null>(
    null,
  );

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      country: "",
      state: "",
      city: "",
      address: "",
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
  const paymentMethod = watch("paymentMethod");

  // Sync default country from Backend Delivery Zones
  useEffect(() => {
    if (zones.length === 0) return;
    const matchedZone = zones.find(
      (z) => z.country.toLowerCase() === (country || "").trim().toLowerCase(),
    );
    if (!matchedZone) {
      const firstZone = zones[0]!;
      setValue("country", firstZone.country, { shouldValidate: true });
      const firstState = firstZone.states[0];
      setValue("state", firstState?.state || "", { shouldValidate: true });
    }
  }, [zones, country, setValue]);

  const selectedZone = useMemo(
    () =>
      zones.find(
        (z) => z.country.toLowerCase() === (country || "").trim().toLowerCase(),
      ),
    [zones, country],
  );

  const availableStates = useMemo(
    () => selectedZone?.states ?? [],
    [selectedZone],
  );

  // Sync state & delivery fee when country or state changes
  useEffect(() => {
    if (!selectedZone) {
      setDeliveryFee(0);
      setSelectedEta("");
      return;
    }
    const matchedState = selectedZone.states.find(
      (s) => s.state.toLowerCase() === (state || "").trim().toLowerCase(),
    );
    if (matchedState) {
      setDeliveryFee(matchedState.fee);
      setSelectedEta(matchedState.estimatedDays || "");
    } else if (selectedZone.states[0]) {
      setValue("state", selectedZone.states[0].state, { shouldValidate: true });
      setDeliveryFee(selectedZone.states[0].fee);
      setSelectedEta(selectedZone.states[0].estimatedDays || "");
    } else {
      setDeliveryFee(0);
      setSelectedEta("");
    }
  }, [selectedZone, state, setValue]);

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const discountAmount = Number(((subtotal * discountPct) / 100).toFixed(2));
  const orderTotalWithDelivery = Math.max(
    0,
    Number((subtotal - discountAmount + deliveryFee).toFixed(2)),
  );

  const giftCardCoversTotal =
    Boolean(appliedGiftCardCode) && giftCardBalance >= orderTotalWithDelivery;

  // Keep gift card error updated if shipping fee/discount changes
  useEffect(() => {
    if (!appliedGiftCardCode) {
      setGiftCardError(null);
      return;
    }
    if (giftCardBalance < orderTotalWithDelivery) {
      setGiftCardError(
        `Gift card balance (${formatCurrency(giftCardBalance)}) is below the total order + delivery (${formatCurrency(orderTotalWithDelivery)}). You can pay via Paystack instead.`,
      );
      if (paymentMethod === "gift_card") {
        setValue("paymentMethod", "paystack");
      }
    } else {
      setGiftCardError(null);
    }
  }, [
    appliedGiftCardCode,
    giftCardBalance,
    orderTotalWithDelivery,
    paymentMethod,
    setValue,
  ]);

  const usingGiftCardPayment =
    paymentMethod === "gift_card" && giftCardCoversTotal;
  const giftCardCredit = usingGiftCardPayment ? orderTotalWithDelivery : 0;
  const payableTotal = Math.max(
    0,
    Number((orderTotalWithDelivery - giftCardCredit).toFixed(2)),
  );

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

      if (res.data.balance < orderTotalWithDelivery) {
        const msg = `Gift card balance (${formatCurrency(res.data.balance)}) must cover your full order + delivery fee (${formatCurrency(orderTotalWithDelivery)}). Please use another card or pay via Paystack.`;
        setGiftCardError(msg);
        toast.error(msg);
      } else {
        setGiftCardError(null);
        setValue("paymentMethod", "gift_card");
        toast.success(
          `Gift card ${res.data.code} applied (${formatCurrency(res.data.balance)} available)!`,
        );
      }
    } catch {
      setGiftCardBalance(0);
      setAppliedGiftCardCode("");
      setGiftCardError(null);
    }
  };

  const clearGiftCard = () => {
    setGiftCardBalance(0);
    setAppliedGiftCardCode("");
    setGiftCardError(null);
    setValue("giftCardCode", "");
    if (paymentMethod === "gift_card") {
      setValue("paymentMethod", "paystack");
    }
  };

  const onSubmit = async (values: CheckoutFormValues) => {
    if (!user) {
      toast.error("Please sign in to complete your order.");
      return;
    }
    if (zones.length === 0) {
      toast.error("Delivery zones are not configured yet. Please contact support.");
      return;
    }
    if (values.paymentMethod === "gift_card" && !giftCardCoversTotal) {
      toast.error(
        `Gift card balance must cover ${formatCurrency(orderTotalWithDelivery)}. Please choose Paystack instead.`,
      );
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
      giftCardCode:
        values.paymentMethod === "gift_card" && appliedGiftCardCode
          ? appliedGiftCardCode
          : undefined,
      paymentMethod: values.paymentMethod,
      orderChannel: values.paymentMethod === "whatsapp" ? "whatsapp" : "online",
      callbackUrl:
        typeof window !== "undefined"
          ? `${window.location.origin}/checkout/verify`
          : undefined,
    });

    if (res.data.payment?.provider === "gift_card") {
      clearCart();
      toast.success("Order paid in full with your Fashion Hubsession Gift Card!");
      window.location.href = "/account";
      return;
    }

    if (res.data.payment?.authorizationUrl) {
      window.location.href = res.data.payment.authorizationUrl;
      return;
    }

    if (res.data.whatsappOrderUrl) {
      clearCart();
      setCompletedWhatsappUrl(res.data.whatsappOrderUrl);
      toast.success("Order created! Continue on WhatsApp or Track Order.");
    }
  };

  const paymentOptions = [
    { value: "paystack", label: "Paystack (Cards, Transfer, USSD)" },
    ...(giftCardCoversTotal
      ? [
          {
            value: "gift_card",
            label: `Gift Card (${appliedGiftCardCode} — ${formatCurrency(giftCardBalance)})`,
          },
        ]
      : []),
    { value: "whatsapp", label: "Order via WhatsApp Concierge" },
  ];

  return (
    <StorefrontLayout>
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-taupe">
            Fashion Hubsession Checkout
          </p>
          <h1 className="mt-1 font-serif text-4xl font-bold">Complete Your Order</h1>
        </div>

        {completedWhatsappUrl ? (
          <div className="space-y-4 rounded-3xl border border-brand-gold bg-white p-8 text-center">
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
          <div className="space-y-4 rounded-3xl border border-brand-black/10 bg-white p-12 text-center">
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
              {!user ? (
                <div className="flex items-center justify-between rounded-2xl border border-brand-gold/40 bg-brand-ivory/60 p-4 text-xs">
                  <span>Please sign in to place your order and track delivery.</span>
                  <Button asChild size="sm">
                    <Link href="/login">Sign In</Link>
                  </Button>
                </div>
              ) : null}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input {...register("customerName")} />
                  {errors.customerName ? (
                    <p className="text-xs text-destructive">
                      {errors.customerName.message}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-1.5">
                  <Label>
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input type="email" {...register("email")} />
                  {errors.email ? (
                    <p className="text-xs text-destructive">{errors.email.message}</p>
                  ) : null}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>
                    Phone / WhatsApp <span className="text-destructive">*</span>
                  </Label>
                  <Input placeholder="08021175935" {...register("phone")} />
                  {errors.phone ? (
                    <p className="text-xs text-destructive">{errors.phone.message}</p>
                  ) : null}
                </div>
                <div className="space-y-1.5">
                  <Label>
                    Country <span className="text-destructive">*</span>
                  </Label>
                  <CustomSelect
                    value={country || ""}
                    disabled={loadingZones || zones.length === 0}
                    placeholder={
                      loadingZones
                        ? "Loading delivery countries..."
                        : zones.length === 0
                          ? "No delivery countries available"
                          : "Select delivery country"
                    }
                    onValueChange={(val) =>
                      setValue("country", val, { shouldValidate: true })
                    }
                    options={zones.map((z) => ({
                      value: z.country,
                      label: toTitleCase(z.country),
                    }))}
                  />
                  {errors.country ? (
                    <p className="text-xs text-destructive">{errors.country.message}</p>
                  ) : null}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>
                    State / Region <span className="text-destructive">*</span>
                  </Label>
                  <CustomSelect
                    value={state || ""}
                    disabled={availableStates.length === 0}
                    placeholder="Select state / region"
                    onValueChange={(val) =>
                      setValue("state", val, { shouldValidate: true })
                    }
                    options={availableStates.map((st) => ({
                      value: st.state,
                      label: `${toTitleCase(st.state)} · ${formatCurrency(st.fee)}`,
                    }))}
                  />
                  {errors.state ? (
                    <p className="text-xs text-destructive">{errors.state.message}</p>
                  ) : null}
                </div>
                <div className="space-y-1.5">
                  <Label>
                    Location / City <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    placeholder="e.g. Victoria Island, Lekki"
                    {...register("city")}
                  />
                  {errors.city ? (
                    <p className="text-xs text-destructive">{errors.city.message}</p>
                  ) : null}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>
                  Delivery Street Address <span className="text-destructive">*</span>
                </Label>
                <Input
                  placeholder="12 Sanusi Fafunwa Street"
                  {...register("address")}
                />
                {errors.address ? (
                  <p className="text-xs text-destructive">{errors.address.message}</p>
                ) : null}
              </div>

              {selectedEta ? (
                <div className="flex items-center gap-2 rounded-2xl border border-brand-black/10 bg-[#F5F2EC] px-4 py-2.5 text-xs text-brand-black/75">
                  <Truck className="h-4 w-4 shrink-0 text-brand-gold" />
                  <span>
                    Estimated delivery to{" "}
                    <strong>{toTitleCase(state || country)}</strong>: {selectedEta} (
                    {formatCurrency(deliveryFee)})
                  </span>
                </div>
              ) : null}

              <div className="space-y-1.5">
                <Label>Payment Method</Label>
                <CustomSelect
                  value={paymentMethod || "paystack"}
                  onValueChange={(val) =>
                    setValue(
                      "paymentMethod",
                      val as "paystack" | "whatsapp" | "gift_card",
                    )
                  }
                  options={paymentOptions}
                />
                <p className="text-[11px] text-brand-taupe">
                  Paystack supports Naira (NGN) Card, Bank Transfer, and USSD.
                </p>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={createOrder.isPending || zones.length === 0}
              >
                {createOrder.isPending
                  ? "Processing..."
                  : usingGiftCardPayment
                    ? `Pay with Gift Card · ${formatCurrency(orderTotalWithDelivery)}`
                    : `Place Order · ${formatCurrency(payableTotal)}`}
              </Button>
            </form>

            {/* Order Summary */}
            <div className="h-fit space-y-5 rounded-3xl bg-[#1A1816] p-6 text-brand-ivory sm:p-8 lg:col-span-5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-bold">Order Summary</h2>
                <InfoPopover
                  title="Order Summary"
                  content="Breakdown of item subtotal, promo discounts, regional shipping fee, and any gift card balance applied."
                />
              </div>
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

              <div className="space-y-2">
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

                {appliedGiftCardCode && giftCardCoversTotal ? (
                  <div className="flex items-center justify-between rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3 py-2 text-[11px] text-emerald-200">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                      {appliedGiftCardCode} ({formatCurrency(giftCardBalance)}) covers
                      full order + delivery
                    </span>
                    <button
                      type="button"
                      onClick={clearGiftCard}
                      className="underline hover:text-white"
                    >
                      Remove
                    </button>
                  </div>
                ) : null}

                {giftCardError ? (
                  <div className="flex items-start gap-2 rounded-xl border border-amber-400/35 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-200">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <div className="space-y-1">
                      <p>{giftCardError}</p>
                      <button
                        type="button"
                        onClick={clearGiftCard}
                        className="underline hover:text-white"
                      >
                        Clear gift card &amp; pay with Paystack
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="flex items-center gap-1.5 text-[11px] text-white/55">
                    <Gift className="h-3 w-3 text-brand-gold" />
                    Gift card balance must cover subtotal + delivery fee (after any
                    discount), or pay via Paystack.
                  </p>
                )}
              </div>

              <div className="space-y-2 text-xs text-white/75">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                {discountAmount > 0 ? (
                  <div className="flex justify-between text-brand-gold">
                    <span>Discount ({appliedCode})</span>
                    <span>-{formatCurrency(discountAmount)}</span>
                  </div>
                ) : null}
                <div className="flex justify-between">
                  <span>
                    Shipping ({toTitleCase(state || country || "Select state")})
                  </span>
                  <span>{formatCurrency(deliveryFee)}</span>
                </div>
                {usingGiftCardPayment && giftCardCredit > 0 ? (
                  <div className="flex justify-between text-emerald-300">
                    <span>Gift Card ({appliedGiftCardCode})</span>
                    <span>-{formatCurrency(giftCardCredit)}</span>
                  </div>
                ) : null}
                <div className="flex justify-between border-t border-white/10 pt-3 text-base font-bold text-white">
                  <span>{usingGiftCardPayment ? "Payable via Paystack" : "Total"}</span>
                  <span>{formatCurrency(payableTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </StorefrontLayout>
  );
}
