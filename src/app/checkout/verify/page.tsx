"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Loader2,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { toast } from "sonner";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { Button } from "@/components/ui/button";
import { orderRequests, storeRequests } from "@/lib/requests";
import { useCartStore } from "@/store/useCartStore";
import { formatCurrency, formatShortId } from "@/utils/formatters";

type FailureDetails = {
  message: string;
  paymentStatus?: string;
  gatewayResponse?: string;
  orderId?: string;
  amount?: number;
  currency?: string;
};

type SuccessDetails = {
  id: string;
  amount?: number;
  currency?: string;
  giftCardCode?: string;
};

function VerifyContent() {
  const params = useSearchParams();
  const queryClient = useQueryClient();
  const { clearCart } = useCartStore();
  const reference = params.get("reference") || params.get("trxref") || "";
  const verifyType = params.get("type") || "order";

  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [successDetails, setSuccessDetails] = useState<SuccessDetails | null>(null);
  const [failureDetails, setFailureDetails] = useState<FailureDetails | null>(null);
  const [retrying, setRetrying] = useState(false);

  useEffect(() => {
    if (!reference) {
      setFailureDetails({
        message: "No payment reference was returned from Paystack.",
        paymentStatus: "failed",
      });
      setStatus("error");
      return;
    }

    if (verifyType === "gift-card") {
      storeRequests
        .verifyGiftCardPayment(reference)
        .then((res) => {
          setSuccessDetails({
            id: res.data._id,
            amount: res.data.amount,
            currency: res.data.currency,
            giftCardCode: res.data.code,
          });
          queryClient.invalidateQueries({ queryKey: ["fh-my-gift-cards"] });
          queryClient.invalidateQueries({ queryKey: ["fh-my-transactions"] });
          setStatus("success");
        })
        .catch((err: unknown) => {
          const payload = axios.isAxiosError(err) ? err.response?.data : undefined;
          setFailureDetails({
            message:
              payload?.message ||
              "We could not confirm your gift card payment immediately.",
            paymentStatus: payload?.data?.paymentStatus,
            gatewayResponse: payload?.data?.gatewayResponse,
            amount: payload?.data?.amount,
            currency: payload?.data?.currency,
          });
          queryClient.invalidateQueries({ queryKey: ["fh-my-transactions"] });
          setStatus("error");
        });
      return;
    }

    orderRequests
      .verifyPaystack(reference)
      .then((res) => {
        clearCart();
        setSuccessDetails({
          id: res.data._id,
          amount: res.data.amount,
          currency: res.data.currency,
        });
        queryClient.invalidateQueries({ queryKey: ["fh-my-orders"] });
        queryClient.invalidateQueries({ queryKey: ["fh-my-transactions"] });
        setStatus("success");
      })
      .catch((err: unknown) => {
        const payload = axios.isAxiosError(err) ? err.response?.data : undefined;
        setFailureDetails({
          message:
            payload?.message ||
            "Your payment was not completed or could not be verified yet.",
          paymentStatus: payload?.data?.paymentStatus,
          gatewayResponse: payload?.data?.gatewayResponse,
          orderId: payload?.data?.orderId,
          amount: payload?.data?.amount,
          currency: payload?.data?.currency,
        });
        queryClient.invalidateQueries({ queryKey: ["fh-my-orders"] });
        queryClient.invalidateQueries({ queryKey: ["fh-my-transactions"] });
        setStatus("error");
      });
  }, [reference, verifyType, clearCart, queryClient]);

  const handleRetryPayment = async () => {
    if (!failureDetails?.orderId) return;
    try {
      setRetrying(true);
      const res = await orderRequests.initializePaystack({
        orderId: failureDetails.orderId,
        callbackUrl: `${window.location.origin}/checkout/verify`,
        forceNewReference: true,
      });
      if (res.data.authorizationUrl) {
        window.location.href = res.data.authorizationUrl;
      }
    } catch {
      toast.error("Unable to restart Paystack checkout. Please try from your account.");
    } finally {
      setRetrying(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="overflow-hidden rounded-[2rem] border border-brand-black/10 bg-white shadow-xl">
        {/* Top Editorial Banner */}
        <div className="bg-[#1A1816] px-6 py-6 text-brand-ivory sm:px-8">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-brand-gold/40 bg-brand-gold/15 text-brand-gold">
                {status === "loading" ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : status === "success" ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-rose-400" />
                )}
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
                  Paystack Checkout
                </p>
                <h1 className="font-serif text-2xl font-bold">
                  {status === "loading"
                    ? "Verifying Payment..."
                    : status === "success"
                      ? verifyType === "gift-card"
                        ? "Gift Card Activated!"
                        : "Payment Confirmed!"
                      : failureDetails?.paymentStatus === "failed"
                        ? "Payment Failed"
                        : "Payment Verification Pending"}
                </h1>
              </div>
            </div>
            {reference ? (
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-white/80">
                {reference}
              </span>
            ) : null}
          </div>
        </div>

        {/* Body */}
        <div className="space-y-6 p-6 sm:p-8">
          {status === "loading" ? (
            <div className="space-y-2 py-6 text-center text-sm text-brand-taupe">
              <p>Confirming settlement with Paystack (NGN)...</p>
              <p className="text-xs">Please do not close this window.</p>
            </div>
          ) : null}

          {status === "success" ? (
            <>
              <p className="text-sm leading-relaxed text-brand-black/80">
                {verifyType === "gift-card"
                  ? `Your Fashion Hubsession E-Gift Card (${successDetails?.giftCardCode || ""}) is now active and ready to redeem.`
                  : "Thank you for shopping with Fashion Hubsession. Your payment is settled and our Lagos atelier has started preparing your order."}
              </p>

              <div className="space-y-2.5 rounded-2xl border border-brand-black/10 bg-[#F5F2EC] p-4 text-xs">
                {successDetails?.id ? (
                  <div className="flex items-center justify-between">
                    <span className="text-brand-taupe">
                      {verifyType === "gift-card" ? "Gift Card Code" : "Order Reference"}
                    </span>
                    <span className="font-mono font-bold text-brand-black">
                      {successDetails.giftCardCode || formatShortId(successDetails.id)}
                    </span>
                  </div>
                ) : null}
                {successDetails?.amount ? (
                  <div className="flex items-center justify-between">
                    <span className="text-brand-taupe">Amount Paid</span>
                    <span className="font-serif text-base font-bold text-brand-black">
                      {formatCurrency(
                        successDetails.amount,
                        successDetails.currency || "NGN",
                      )}
                    </span>
                  </div>
                ) : null}
                <div className="flex items-center justify-between">
                  <span className="text-brand-taupe">Status</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
                    <ShieldCheck className="h-3 w-3" />
                    Successful
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button asChild className="flex-1 gap-1.5 rounded-full">
                  <Link href="/account">
                    <span>
                      {verifyType === "gift-card"
                        ? "View Gift Cards"
                        : "View Orders & Transactions"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
                {verifyType !== "gift-card" && successDetails?.id ? (
                  <Button asChild variant="outline" className="rounded-full">
                    <Link
                      href={`/track-order?id=${encodeURIComponent(
                        formatShortId(successDetails.id),
                      )}`}
                    >
                      Track Order
                    </Link>
                  </Button>
                ) : (
                  <Button asChild variant="outline" className="rounded-full">
                    <Link href="/shop" className="gap-1.5">
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Shop More
                    </Link>
                  </Button>
                )}
              </div>
            </>
          ) : null}

          {status === "error" ? (
            <>
              <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 text-xs text-rose-900 space-y-1">
                <p className="font-semibold">
                  {failureDetails?.message || "Payment was not completed."}
                </p>
                {failureDetails?.gatewayResponse ? (
                  <p className="text-rose-700">
                    Paystack response: {failureDetails.gatewayResponse}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2 rounded-2xl border border-brand-black/10 bg-[#F5F2EC] p-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-brand-taupe">Transaction Reference</span>
                  <span className="font-mono font-bold text-brand-black">
                    {reference || "—"}
                  </span>
                </div>
                {failureDetails?.amount ? (
                  <div className="flex items-center justify-between">
                    <span className="text-brand-taupe">Amount</span>
                    <span className="font-semibold text-brand-black">
                      {formatCurrency(
                        failureDetails.amount,
                        failureDetails.currency || "NGN",
                      )}
                    </span>
                  </div>
                ) : null}
                <div className="flex items-center justify-between">
                  <span className="text-brand-taupe">Status</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-rose-800">
                    <CreditCard className="h-3 w-3" />
                    {failureDetails?.paymentStatus || "Failed / Pending"}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {failureDetails?.orderId ? (
                  <Button
                    type="button"
                    disabled={retrying}
                    onClick={handleRetryPayment}
                    className="flex-1 gap-1.5 rounded-full"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {retrying ? "Redirecting to Paystack..." : "Retry Paystack Payment"}
                  </Button>
                ) : (
                  <Button asChild className="flex-1 rounded-full">
                    <Link href="/checkout">Return to Checkout</Link>
                  </Button>
                )}
                <Button asChild variant="outline" className="rounded-full">
                  <Link href="/account">View Transactions</Link>
                </Button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function CheckoutVerifyPage() {
  return (
    <StorefrontLayout>
      <Suspense
        fallback={
          <div className="py-20 text-center text-sm text-brand-taupe">
            Loading verification status...
          </div>
        }
      >
        <VerifyContent />
      </Suspense>
    </StorefrontLayout>
  );
}
