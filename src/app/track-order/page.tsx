"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  ClipboardList,
  Copy,
  CreditCard,
  MapPin,
  MessageCircle,
  Package,
  PackageCheck,
  Search,
  Sparkles,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OCHAKA_IMAGES } from "@/constants/editorial";
import { useLoggedInUser, useTrackOrder } from "@/hooks";
import { formatCurrency, formatDate } from "@/utils/formatters";
import type { OrderStatus } from "@/types";

type StepMeta = {
  status: OrderStatus;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
};

const ORDER_STEPS: StepMeta[] = [
  {
    status: "Processing",
    label: "Processing",
    description: "Order logged & queued at our Lagos atelier",
    icon: ClipboardList,
  },
  {
    status: "Payment Confirmed",
    label: "Payment Confirmed",
    description: "Paystack or concierge settlement verified",
    icon: CreditCard,
  },
  {
    status: "Handcrafting",
    label: "Handcrafting",
    description: "Artisans cutting, weaving & finishing your piece",
    icon: Sparkles,
  },
  {
    status: "On the way",
    label: "On the way",
    description: "Dispatched via Lagos Express or DHL courier",
    icon: Truck,
  },
  {
    status: "Delivered",
    label: "Delivered",
    description: "Signed & delivered to your doorstep",
    icon: PackageCheck,
  },
];

export default function TrackOrderPage() {
  const [input, setInput] = useState("");
  const [queryId, setQueryId] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const { data: user } = useLoggedInUser();
  const { data: order, isLoading, isError } = useTrackOrder(queryId);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const idFromUrl = params.get("id");
    if (idFromUrl) {
      setInput(idFromUrl);
      setQueryId(idFromUrl);
    }
  }, []);

  const isCancelled = order?.status === "Cancelled";
  const activeIdx = order
    ? ORDER_STEPS.findIndex((step) => step.status === order.status)
    : -1;
  const progressPercent =
    activeIdx >= 0
      ? Math.round((activeIdx / (ORDER_STEPS.length - 1)) * 100)
      : 0;

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(label);
    toast.success(`${label} copied`);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === label ? null : prev));
    }, 1500);
  };

  return (
    <StorefrontLayout>
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6 lg:py-16">
        {/* Hero Header */}
        <div className="space-y-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-taupe">
            Order Tracking
          </p>
          <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl">
            Track Your Order
          </h1>
          <p className="mx-auto max-w-xl text-sm text-brand-taupe">
            Enter your Order ID (or 8-character short ID such as{" "}
            <span className="font-mono font-medium text-brand-black">#09C368FF</span>) to
            inspect live atelier crafting and courier milestones.
          </p>
        </div>

        {/* Search Pill Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setQueryId(input.trim());
          }}
          className="flex flex-col gap-2.5 rounded-3xl border border-brand-black/10 bg-white p-3 shadow-sm sm:flex-row sm:items-center"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-taupe" />
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. #09C368FF or full Order ID"
              aria-label="Order ID"
              className="h-11 rounded-2xl border-brand-black/10 pl-10 font-mono text-sm"
            />
          </div>
          <Button type="submit" className="h-11 rounded-2xl px-7">
            Track Order
          </Button>
        </form>

        {isLoading ? (
          <div className="rounded-3xl border border-brand-black/10 bg-white p-10 text-center text-sm text-brand-taupe shadow-sm">
            Looking up your atelier order...
          </div>
        ) : null}

        {isError ? (
          <div className="flex flex-col items-center gap-2 rounded-3xl border border-rose-200 bg-rose-50/80 p-6 text-center text-sm text-rose-700">
            <AlertCircle className="h-5 w-5" />
            <p className="font-medium">
              No order found for that Order ID. Please verify your confirmation email.
            </p>
          </div>
        ) : null}

        {order ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden rounded-[2rem] border border-brand-black/10 bg-white shadow-xl"
          >
            {/* Dark Editorial Header Strip */}
            <div className="bg-[#1A1816] px-6 py-6 text-brand-ivory sm:px-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-brand-gold/40 bg-brand-gold/15 text-brand-gold">
                    <PackageCheck className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-serif text-2xl font-bold tracking-tight">
                        {order.shortId}
                      </h2>
                      <button
                        type="button"
                        onClick={() => handleCopy("Order ID", order.shortId)}
                        className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-white/80 transition hover:bg-white/20"
                      >
                        {copiedKey === "Order ID" ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-300" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/65">
                      <span>Placed {formatDate(order.createdAt)}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-brand-gold" />
                        {[order.state, order.country].filter(Boolean).join(", ") ||
                          "Lagos, Nigeria"}
                      </span>
                      <span>·</span>
                      <span className="capitalize">
                        {order.orderChannel} order
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium capitalize text-white/85">
                    Payment: {order.paymentStatus}
                  </span>
                  <span
                    className={`rounded-full px-4 py-1 text-xs font-semibold ${
                      isCancelled
                        ? "bg-rose-500/20 text-rose-200 border border-rose-400/40"
                        : "bg-brand-gold text-brand-black"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-8 p-6 sm:p-8">
              {/* Order Process Vector Stepper */}
              {isCancelled ? (
                <div className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <p className="font-semibold">This order was cancelled</p>
                    <p className="mt-0.5 text-rose-700/85">
                      Please reach out to our client concierge if you need assistance or wish to reorder.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold uppercase tracking-[0.18em] text-brand-taupe">
                      Order Journey
                    </span>
                    <span className="font-medium text-brand-black">
                      Stage {Math.max(1, activeIdx + 1)} of {ORDER_STEPS.length}
                    </span>
                  </div>

                  {/* Connecting Progress Rail (Desktop) */}
                  <div className="relative hidden md:block">
                    <div className="absolute left-8 right-8 top-6 h-0.5 bg-brand-black/10">
                      <div
                        className="h-full bg-brand-gold transition-all duration-500"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <div className="relative grid grid-cols-5 gap-3">
                      {ORDER_STEPS.map((step, idx) => {
                        const StepIcon = step.icon;
                        const reached = activeIdx >= idx;
                        const isCurrent = activeIdx === idx;
                        return (
                          <div
                            key={step.status}
                            className="flex flex-col items-center text-center"
                          >
                            <div
                              className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border-2 transition-all ${
                                isCurrent
                                  ? "border-brand-gold bg-brand-black text-brand-gold shadow-lg ring-4 ring-brand-gold/20"
                                  : reached
                                    ? "border-brand-black bg-brand-black text-brand-ivory"
                                    : "border-brand-black/10 bg-[#F5F2EC] text-brand-taupe"
                              }`}
                            >
                              <StepIcon className="h-5 w-5" />
                              {reached && !isCurrent ? (
                                <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-gold text-brand-black">
                                  <Check className="h-2.5 w-2.5" />
                                </span>
                              ) : null}
                            </div>
                            <p
                              className={`mt-3 text-xs font-semibold ${
                                reached ? "text-brand-black" : "text-brand-taupe"
                              }`}
                            >
                              {step.label}
                            </p>
                            <p className="mt-1 text-[11px] leading-snug text-brand-black/55">
                              {step.description}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Vertical Timeline (Mobile / Tablet) */}
                  <div className="space-y-3 md:hidden">
                    {ORDER_STEPS.map((step, idx) => {
                      const StepIcon = step.icon;
                      const reached = activeIdx >= idx;
                      const isCurrent = activeIdx === idx;
                      return (
                        <div
                          key={step.status}
                          className={`flex items-start gap-3.5 rounded-2xl border p-3.5 transition ${
                            isCurrent
                              ? "border-brand-gold bg-brand-black text-brand-ivory"
                              : reached
                                ? "border-brand-black/15 bg-[#F5F2EC]"
                                : "border-brand-black/10 bg-white opacity-60"
                          }`}
                        >
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                              isCurrent
                                ? "bg-brand-gold text-brand-black"
                                : reached
                                  ? "bg-brand-black text-brand-ivory"
                                  : "bg-brand-ivory text-brand-taupe"
                            }`}
                          >
                            <StepIcon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-xs font-bold">{step.label}</p>
                            <p
                              className={`mt-0.5 text-[11px] ${
                                isCurrent ? "text-white/75" : "text-brand-black/65"
                              }`}
                            >
                              {step.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Courier Tracking Banner */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-black/10 bg-[#F5F2EC] p-4 text-xs">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-black text-brand-gold">
                    <Truck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-taupe">
                      Courier Waybill
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-bold text-brand-black">
                      {order.trackingNumber || "Awaiting courier assignment"}
                    </p>
                  </div>
                </div>
                {order.trackingNumber ? (
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy("Tracking Number", order.trackingNumber)
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand-black/15 bg-white px-3 py-1.5 text-[11px] font-medium text-brand-black transition hover:bg-brand-ivory"
                  >
                    {copiedKey === "Tracking Number" ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy Tracking #
                      </>
                    )}
                  </button>
                ) : (
                  <span className="text-[11px] text-brand-black/60">
                    Updated {formatDate(order.updatedAt)}
                  </span>
                )}
              </div>

              {/* Commissioned Pieces with Thumbnails */}
              <div className="space-y-3 border-t border-brand-black/10 pt-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-taupe">
                    Pieces in This Order ({order.products.length})
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs text-brand-taupe">
                    <Package className="h-3.5 w-3.5" />
                    Atelier Inspected
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {order.products.map((item, i) => {
                    const thumb =
                      item.attachments?.[0] ??
                      OCHAKA_IMAGES.products[i % OCHAKA_IMAGES.products.length] ??
                      OCHAKA_IMAGES.products[0]!;
                    return (
                      <div
                        key={`${item.productName}-${i}`}
                        className="flex items-center gap-3.5 rounded-2xl border border-brand-black/10 bg-[#F9F7F3] p-3"
                      >
                        <img
                          src={thumb}
                          alt={item.productName}
                          className="h-14 w-14 shrink-0 rounded-xl border border-brand-black/10 object-cover object-top"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-sm font-bold text-brand-black">
                            {item.productName}
                          </p>
                          <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-brand-black/65">
                            <span className="rounded-full bg-white px-2 py-0.5 font-medium border border-brand-black/10">
                              Qty {item.quantity}
                            </span>
                            {item.color ? (
                              <span className="rounded-full bg-white px-2 py-0.5 border border-brand-black/10">
                                {item.color}
                              </span>
                            ) : null}
                            {item.size ? (
                              <span className="rounded-full bg-white px-2 py-0.5 border border-brand-black/10">
                                Size {item.size}
                              </span>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Total & Concierge CTA */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-brand-black/10 pt-5">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-brand-taupe">
                    Order Total
                  </p>
                  <p className="font-serif text-2xl font-bold text-brand-black">
                    {formatCurrency(order.amount, order.currency)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Button asChild variant="outline" size="sm" className="rounded-full">
                    <Link href="/help" className="gap-1.5">
                      <MessageCircle className="h-3.5 w-3.5" />
                      Shipping Help
                    </Link>
                  </Button>
                  <Button asChild size="sm" className="rounded-full">
                    <Link href={user ? "/account" : "/login"}>
                      {user ? "My Account" : "Sign In"}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </div>
    </StorefrontLayout>
  );
}
