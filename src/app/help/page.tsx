"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Package, RefreshCw, Sparkles, Truck } from "lucide-react";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { CommonQuestionsSection } from "@/components/common/CommonQuestionsSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OCHAKA_IMAGES } from "@/constants/editorial";
import { useTrackOrder } from "@/hooks";
import { formatCurrency, formatDate } from "@/utils/formatters";

type HelpTab = "shipping" | "exchanges" | "care" | "track";

export default function HelpPage() {
  const [activeTab, setActiveTab] = useState<HelpTab>("shipping");
  const [orderInput, setOrderInput] = useState("");
  const [searchId, setSearchId] = useState("");

  const { data: trackedOrder, isLoading: trackingLoading, isError: trackingError } =
    useTrackOrder(searchId);

  const tabs: { id: HelpTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "shipping", label: "Shipping", icon: Truck },
    { id: "exchanges", label: "Exchanges", icon: RefreshCw },
    { id: "care", label: "Care", icon: Sparkles },
    { id: "track", label: "Track Order", icon: Package },
  ];

  const shippingSteps = [
    {
      step: "Step 01",
      desc: "We confirm your order via email & WhatsApp and inspect every stitch in Lagos.",
      thumb: OCHAKA_IMAGES.editorial.logistics,
    },
    {
      step: "Step 02",
      desc: "Lagos Express arrives in 1–2 business days; Nationwide Nigeria in 2–5 business days.",
      thumb: OCHAKA_IMAGES.editorial.logistics,
    },
    {
      step: "Step 03",
      desc: "Global DHL / FedEx courier delivery reaches UK, US, Canada & Europe in 5–8 business days.",
      thumb: OCHAKA_IMAGES.editorial.logistics,
    },
  ];

  const exchangeSteps = [
    {
      step: "Step 01",
      desc: "Message our client concierge within 7 days of delivery with your Order ID.",
      thumb: OCHAKA_IMAGES.products[3],
    },
    {
      step: "Step 02",
      desc: "Keep your piece unused in its Fashion Hubsession dust bag with original tags intact.",
      thumb: OCHAKA_IMAGES.products[4],
    },
    {
      step: "Step 03",
      desc: "Choose an instant exchange or store credit once our Lagos studio inspects the return.",
      thumb: OCHAKA_IMAGES.products[5],
    },
  ];

  const careSteps = [
    {
      step: "Step 01",
      desc: "Store lightly stuffed with acid-free tissue inside its breathable cotton dust bag.",
      thumb: OCHAKA_IMAGES.categories[0],
    },
    {
      step: "Step 02",
      desc: "Keep hand-loomed Aso-oke and plush velvet away from prolonged direct sunlight or moisture.",
      thumb: OCHAKA_IMAGES.categories[1],
    },
    {
      step: "Step 03",
      desc: "Buff leather and champagne-gold hardware gently with a dry, lint-free cloth.",
      thumb: OCHAKA_IMAGES.categories[2],
    },
  ];

  return (
    <StorefrontLayout>
      {/* Top Editorial Header with Inline Photo Pills + Write to us CTA (Matches NOVE Screenshot 5) */}
      <section className="w-full px-3 pt-10 pb-10 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <h1 className="max-w-3xl font-serif text-4xl font-bold leading-[1.1] tracking-tight text-brand-black sm:text-5xl lg:text-6xl">
            <span className="inline-flex items-center align-middle mr-3">
              <img
                src={OCHAKA_IMAGES.editorial.logistics}
                alt="Shipping & Logistics"
                className="h-11 w-16 rounded-2xl object-cover shadow-sm sm:h-14 sm:w-20"
              />
            </span>
            Shipping, exchanges,{" "}
            <span className="text-brand-black/55">
              tracking and{" "}
              <span className="inline-flex items-center align-middle mx-1.5">
                <img
                  src={OCHAKA_IMAGES.categories[1]}
                  alt="Care"
                  className="h-11 w-16 rounded-2xl object-cover shadow-sm sm:h-14 sm:w-20"
                />
              </span>
              care
            </span>
          </h1>

          <div className="max-w-xs space-y-4">
            <p className="text-sm leading-relaxed text-brand-black/70">
              Lagos &amp; global dispatch, 7-day peace-of-mind exchanges, and dedicated care on every handcrafted piece.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#EFECE6] px-5 py-2.5 text-xs font-medium text-brand-black transition hover:bg-[#E5E0D7]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Write to us</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Edge-to-Edge Full-Width NOVE Dark Folder Frame + Connected White Body */}
      <section className="w-full bg-brand-black px-3 pt-5 pb-8 sm:px-6 lg:px-10">
        {/* Folder Tab Strip */}
        <div className="overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="inline-flex min-w-full items-end gap-1.5 px-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex shrink-0 items-center gap-2 rounded-t-2xl px-5 py-3.5 text-xs font-medium transition-all ${
                    active
                      ? "bg-white font-semibold text-brand-black shadow-sm"
                      : "bg-white/[0.04] text-white/70 hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="help-active-tab-accent"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-x-4 top-0 h-0.5 rounded-full bg-brand-gold"
                    />
                  ) : null}
                  <Icon
                    className={`h-3.5 w-3.5 ${
                      active ? "text-brand-gold" : "text-white/60"
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Connected White Folder Body */}
        <div
          className={`rounded-2xl bg-white p-6 text-brand-black sm:p-10 lg:p-12 ${
            activeTab === "shipping" ? "rounded-tl-none" : ""
          }`}
        >
          <AnimatePresence>
            {activeTab === "shipping" && (
              <motion.div
                key="shipping"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 space-y-6">
                  <div className="flex items-center justify-between border-b border-brand-black/10 pb-3 text-sm">
                    <span className="font-medium">Shipping and delivery</span>
                    <span className="text-xs text-brand-black/55">1 to 5 business days</span>
                  </div>
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#F5F2EC]">
                    <img
                      src={OCHAKA_IMAGES.editorial.craft}
                      alt="Fashion Hubsession Studio Packaging"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <p className="text-xs text-brand-black/55">
                      Delivery: <span className="font-medium text-brand-black">Lagos 1–2 days, Nationwide 2–5 days</span>
                    </p>
                    <h2 className="mt-1 font-serif text-3xl font-bold">Shipping and delivery</h2>
                    <p className="mt-1 text-sm text-brand-black/60">
                      Where we ship, how long it takes, and how every piece is prepared.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {shippingSteps.map((item) => (
                      <div
                        key={item.step}
                        className="flex items-center justify-between gap-4 rounded-2xl bg-[#F5F2EC] p-4 sm:p-5"
                      >
                        <div className="space-y-2">
                          <span className="inline-block rounded-full border border-brand-black/15 bg-white px-3 py-0.5 text-[11px] font-medium">
                            {item.step}
                          </span>
                          <p className="text-sm font-medium text-brand-black/85">{item.desc}</p>
                        </div>
                        <img
                          src={item.thumb}
                          alt={item.step}
                          className="h-16 w-16 shrink-0 rounded-xl object-cover shadow-sm"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "exchanges" && (
              <motion.div
                key="exchanges"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 space-y-6">
                  <div className="flex items-center justify-between border-b border-brand-black/10 pb-3 text-sm">
                    <span className="font-medium">Returns &amp; Exchanges</span>
                    <span className="text-xs text-brand-black/55">Within 7 days</span>
                  </div>
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#F5F2EC]">
                    <img
                      src={OCHAKA_IMAGES.editorial.press}
                      alt="7-Day Exchange"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <p className="text-xs text-brand-black/55">Policy: 7-Day Peace of Mind</p>
                    <h2 className="mt-1 font-serif text-3xl font-bold">7-Day Peace of Mind Exchange</h2>
                    <p className="mt-1 text-sm text-brand-black/60">
                      Unused items in their original Fashion Hubsession dust bag and packaging with tags intact may be exchanged within 7 days of delivery.
                    </p>
                  </div>
                  <div className="space-y-3">
                    {exchangeSteps.map((item) => (
                      <div
                        key={item.step}
                        className="flex items-center justify-between gap-4 rounded-2xl bg-[#F5F2EC] p-4 sm:p-5"
                      >
                        <div className="space-y-2">
                          <span className="inline-block rounded-full border border-brand-black/15 bg-white px-3 py-0.5 text-[11px] font-medium">
                            {item.step}
                          </span>
                          <p className="text-sm font-medium text-brand-black/85">{item.desc}</p>
                        </div>
                        <img
                          src={item.thumb}
                          alt={item.step}
                          className="h-16 w-16 shrink-0 rounded-xl object-cover shadow-sm"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "care" && (
              <motion.div
                key="care"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 space-y-6">
                  <div className="flex items-center justify-between border-b border-brand-black/10 pb-3 text-sm">
                    <span className="font-medium">Material Care</span>
                    <span className="text-xs text-brand-black/55">Aso-oke, Leather &amp; Velvet</span>
                  </div>
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#F5F2EC]">
                    <img
                      src={OCHAKA_IMAGES.editorial.sustainability}
                      alt="Material Care"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <p className="text-xs text-brand-black/55">Atelier Guide</p>
                    <h2 className="mt-1 font-serif text-3xl font-bold">Caring for Aso-oke, Leather &amp; Velvet</h2>
                    <p className="mt-1 text-sm text-brand-black/60">
                      Preserve the texture, colour depth, and champagne-gold finish of your collection.
                    </p>
                  </div>
                  <div className="space-y-3">
                    {careSteps.map((item) => (
                      <div
                        key={item.step}
                        className="flex items-center justify-between gap-4 rounded-2xl bg-[#F5F2EC] p-4 sm:p-5"
                      >
                        <div className="space-y-2">
                          <span className="inline-block rounded-full border border-brand-black/15 bg-white px-3 py-0.5 text-[11px] font-medium">
                            {item.step}
                          </span>
                          <p className="text-sm font-medium text-brand-black/85">{item.desc}</p>
                        </div>
                        <img
                          src={item.thumb}
                          alt={item.step}
                          className="h-16 w-16 shrink-0 rounded-xl object-cover shadow-sm"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "track" && (
              <motion.div
                key="track"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="max-w-2xl space-y-6"
              >
                <div>
                  <p className="text-xs uppercase tracking-widest text-brand-taupe">Order Tracking</p>
                  <h2 className="mt-1 font-serif text-3xl font-bold">Track by Order ID</h2>
                  <p className="mt-1 text-sm text-brand-black/65">
                    Enter your full Order ID, 8-character short ID (e.g. #A1B2C3D4), or Paystack reference.
                  </p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSearchId(orderInput);
                  }}
                  className="flex gap-2"
                >
                  <Input
                    value={orderInput}
                    onChange={(e) => setOrderInput(e.target.value)}
                    placeholder="Enter Order ID..."
                    className="rounded-full bg-[#F5F2EC]"
                  />
                  <Button type="submit" className="rounded-full px-7">
                    Track
                  </Button>
                </form>

                {trackingLoading && <p className="text-xs text-brand-taupe">Looking up order...</p>}
                {trackingError && (
                  <p className="text-xs text-rose-600">Order not found. Please check your Order ID.</p>
                )}
                {trackedOrder && (
                  <div className="space-y-2 rounded-2xl bg-[#F5F2EC] p-5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold">{trackedOrder.shortId}</span>
                      <span className="rounded-full bg-brand-black px-3 py-1 font-semibold text-white">
                        {trackedOrder.status}
                      </span>
                    </div>
                    <p className="text-brand-black/75">
                      Total: {formatCurrency(trackedOrder.amount, trackedOrder.currency)} · Placed{" "}
                      {formatDate(trackedOrder.createdAt)}
                    </p>
                    {trackedOrder.trackingNumber && (
                      <p className="font-medium text-brand-black">
                        Courier Tracking: {trackedOrder.trackingNumber}
                      </p>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Reusable NOVE Common Questions FAQ Bento Section (Matches Screenshot 1) */}
      <CommonQuestionsSection />
    </StorefrontLayout>
  );
}
