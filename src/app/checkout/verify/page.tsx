"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { Button } from "@/components/ui/button";
import { orderRequests, storeRequests } from "@/lib/requests";

function VerifyContent() {
  const params = useSearchParams();
  const reference = params.get("reference") || params.get("trxref") || "";
  const verifyType = params.get("type") || "order";
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [giftCardCode, setGiftCardCode] = useState<string | null>(null);

  useEffect(() => {
    if (!reference) {
      setStatus("error");
      return;
    }
    if (verifyType === "gift-card") {
      storeRequests
        .verifyGiftCardPayment(reference)
        .then((res) => {
          setGiftCardCode(res.data.code);
          setStatus("success");
        })
        .catch(() => setStatus("error"));
      return;
    }
    orderRequests
      .verifyPaystack(reference)
      .then(() => setStatus("success"))
      .catch(() => setStatus("error"));
  }, [reference, verifyType]);

  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center space-y-4">
      {status === "loading" && (
        <h1 className="font-serif text-3xl font-bold">Verifying Paystack Payment...</h1>
      )}
      {status === "success" && (
        <>
          <h1 className="font-serif text-3xl font-bold">
            {verifyType === "gift-card" ? "Gift Card Activated!" : "Payment Confirmed!"}
          </h1>
          <p className="text-sm text-brand-taupe">
            {verifyType === "gift-card"
              ? `Your Fashion Hubsession Gift Card${giftCardCode ? ` (${giftCardCode})` : ""} is now active and ready to shop with.`
              : "Thank you for shopping with Fashion Hubsession. Our artisans are preparing your order."}
          </p>
          <Button asChild>
            <Link href="/account">
              {verifyType === "gift-card" ? "View Gift Cards in Account" : "View My Orders"}
            </Link>
          </Button>
        </>
      )}
      {status === "error" && (
        <>
          <h1 className="font-serif text-3xl font-bold">Verification Pending</h1>
          <p className="text-sm text-brand-taupe">
            We could not verify reference {reference || "—"} immediately. Check your account orders or contact WhatsApp support.
          </p>
          <Button asChild variant="outline">
            <Link href="/account">Go to Account</Link>
          </Button>
        </>
      )}
    </div>
  );
}

export default function CheckoutVerifyPage() {
  return (
    <StorefrontLayout>
      <Suspense fallback={<div className="py-20 text-center">Loading...</div>}>
        <VerifyContent />
      </Suspense>
    </StorefrontLayout>
  );
}

