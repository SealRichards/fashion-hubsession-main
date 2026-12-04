"use client";

import React, { useState } from "react";
import { PackageCheck } from "lucide-react";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTrackOrder } from "@/hooks";
import { formatCurrency, formatDate } from "@/utils/formatters";
import type { OrderStatus } from "@/types";

const STEPS: OrderStatus[] = [
  "Processing",
  "Payment Confirmed",
  "Handcrafting",
  "On the way",
  "Delivered",
];

export default function TrackOrderPage() {
  const [input, setInput] = useState("");
  const [queryId, setQueryId] = useState("");
  const { data: order, isLoading, isError } = useTrackOrder(queryId);

  const activeIdx = order ? STEPS.indexOf(order.status) : -1;

  return (
    <StorefrontLayout>
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 space-y-8">
        <div className="text-center space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-taupe">
            Order Tracking
          </p>
          <h1 className="font-serif text-4xl font-bold">Track Your Order</h1>
          <p className="text-sm text-brand-taupe">
            Enter your Order ID (or 8-character short ID) to check live crafting and delivery progress.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setQueryId(input);
          }}
          className="flex gap-2 rounded-2xl border border-brand-black/10 bg-white p-3 shadow-sm"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. #A1B2C3D4 or full Order ID"
            aria-label="Order ID"
          />
          <Button type="submit">Track Order</Button>
        </form>

        {isLoading && <p className="text-center text-sm text-brand-taupe">Searching...</p>}
        {isError && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-center text-sm text-rose-700">
            No order found for that Order ID. Please verify your confirmation email.
          </div>
        )}

        {order && (
          <div className="rounded-3xl border border-brand-black/10 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
              <div className="flex items-center gap-2.5">
                <PackageCheck className="h-5 w-5 text-brand-gold" />
                <div>
                  <p className="font-serif text-xl font-bold">{order.shortId}</p>
                  <p className="text-xs text-brand-taupe">
                    Placed {formatDate(order.createdAt)} · {order.state || order.country}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-brand-black px-4 py-1.5 text-xs font-semibold text-brand-gold">
                {order.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {STEPS.map((step, idx) => (
                <div
                  key={step}
                  className={`rounded-xl border p-3 text-center text-xs font-medium ${
                    activeIdx >= idx
                      ? "border-brand-gold bg-brand-black text-brand-ivory"
                      : "bg-brand-ivory/40 text-brand-taupe"
                  }`}
                >
                  {step}
                </div>
              ))}
            </div>

            {order.trackingNumber && (
              <p className="text-xs font-medium">
                Courier Tracking Number:{" "}
                <span className="font-mono font-bold">{order.trackingNumber}</span>
              </p>
            )}

            <div className="space-y-2 border-t pt-4 text-sm">
              {order.products.map((item, i) => (
                <div key={i} className="flex justify-between">
                  <span>
                    {item.productName} × {item.quantity}
                  </span>
                </div>
              ))}
              <div className="flex justify-between font-bold pt-2">
                <span>Order Total</span>
                <span>{formatCurrency(order.amount, order.currency)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </StorefrontLayout>
  );
}

