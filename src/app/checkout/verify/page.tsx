"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { Button } from "@/components/ui/button";
import { orderRequests } from "@/lib/requests";

function VerifyContent() {
  const params = useSearchParams();
  const reference = params.get("reference") || params.get("trxref") || "";
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

  useEffect(() => {
    if (!reference) {
      setStatus("error");
      return;
    }
    orderRequests
      .verifyPaystack(reference)
      .then(() => setStatus("success"))
      .catch(() => setStatus("error"));
  }, [reference]);

  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center space-y-4">
      {status === "loading" && (
        <h1 className="font-serif text-3xl font-bold">Verifying Paystack Payment...</h1>
      )}
      {status === "success" && (
        <>
          <h1 className="font-serif text-3xl font-bold">Payment Confirmed!</h1>
          <p className="text-sm text-brand-taupe">
            Thank you for shopping with Fashion Hubsession. Our artisans are preparing your order.
          </p>
          <Button asChild>
            <Link href="/account">View My Orders</Link>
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

