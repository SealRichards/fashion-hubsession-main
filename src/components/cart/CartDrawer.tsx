"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { OCHAKA_IMAGES } from "@/constants/editorial";
import { useProducts } from "@/hooks";
import { useCartStore } from "@/store/useCartStore";
import { formatCurrency } from "@/utils/formatters";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeDrawer,
    addItem,
    removeItem,
    updateQuantity,
  } = useCartStore();

  const { data: catalogProducts = [] } = useProducts({ sort: "popular" });

  const suggestedProducts = useMemo(() => {
    const inBagIds = new Set(items.map((i) => i.id));
    const available = catalogProducts.filter(
      (p) =>
        !inBagIds.has(p._id) &&
        (p.quantity > 0 || p.availabilityStatus === "pre_order"),
    );

    if (items.length === 0) {
      return [...available]
        .sort((a, b) => (b.sold || 0) - (a.sold || 0))
        .slice(0, 2);
    }

    const bagSubtitles = new Set(
      items.map((i) => (i.subtitle || "").toLowerCase()).filter(Boolean),
    );
    const bagProductTypes = new Set(
      catalogProducts
        .filter((p) => inBagIds.has(p._id))
        .flatMap((p) => [p.productType, p.collectionName, p.material])
        .map((v) => (v || "").toLowerCase())
        .filter(Boolean),
    );

    return [...available]
      .sort((a, b) => {
        const aRelated =
          bagProductTypes.has((a.productType || "").toLowerCase()) ||
          bagProductTypes.has((a.collectionName || "").toLowerCase()) ||
          bagProductTypes.has((a.material || "").toLowerCase()) ||
          bagSubtitles.has((a.material || a.productType || "").toLowerCase())
            ? 1
            : 0;
        const bRelated =
          bagProductTypes.has((b.productType || "").toLowerCase()) ||
          bagProductTypes.has((b.collectionName || "").toLowerCase()) ||
          bagProductTypes.has((b.material || "").toLowerCase()) ||
          bagSubtitles.has((b.material || b.productType || "").toLowerCase())
            ? 1
            : 0;
        if (bRelated !== aRelated) return bRelated - aRelated;
        return (b.sold || 0) - (a.sold || 0);
      })
      .slice(0, 2);
  }, [catalogProducts, items]);

  if (!isOpen) return null;

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm p-3 sm:p-5">
      <div className="flex h-full w-full max-w-[400px] flex-col rounded-3xl bg-[#1A1816] text-brand-ivory shadow-2xl border border-white/10">
        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-6 pb-3">
          <div>
            <h2 className="font-serif text-xl font-semibold">
              Your bag <span className="text-sm font-normal text-white/60">({totalCount})</span>
            </h2>
            <p className="mt-1 text-xs text-white/60">
              Lagos delivery in 1–2 days · Nationwide &amp; DHL worldwide.
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-white/20"
            aria-label="Close bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Bag Items */}
        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-3">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
              <p className="text-sm text-white/75">Your Fashion Hubsession bag is empty.</p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="mt-3 inline-block text-xs font-semibold text-brand-gold underline"
              >
                Explore Handcrafted Pieces
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.id}-${item.color || ""}-${item.size || ""}`}
                className="space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-white">{item.productName}</span>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id, item.color, item.size)}
                    className="text-[11px] text-white/55 underline hover:text-white"
                  >
                    Remove
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-2.5">
                  <img
                    src={item.image}
                    alt={item.productName}
                    className="h-12 w-12 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] text-white/65">
                      {[item.subtitle, item.color, item.size].filter(Boolean).join(" · ") ||
                        "Handcrafted Luxury"}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-2 py-1 text-xs">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1, item.color, item.size)
                      }
                      aria-label="Decrease quantity"
                      className="text-white/70 hover:text-white"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-[14px] text-center font-medium">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1, item.color, item.size)
                      }
                      aria-label="Increase quantity"
                      className="text-white/70 hover:text-white"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>

                  <span className="shrink-0 text-xs font-semibold">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            ))
          )}

          {/* Dynamic Product Suggestions ("or add") */}
          {suggestedProducts.length > 0 && (
            <div className="pt-2">
              <div className="mb-2.5 flex items-center gap-3 text-[11px] text-white/45">
                <div className="h-px flex-1 bg-white/10" />
                <span>{items.length === 0 ? "top pieces" : "you may also like"}</span>
                <div className="h-px flex-1 bg-white/10" />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {suggestedProducts.map((prod, idx) => {
                  const thumb =
                    prod.attachments?.[0] ||
                    OCHAKA_IMAGES.products[idx % OCHAKA_IMAGES.products.length] ||
                    "";
                  return (
                    <button
                      key={prod._id}
                      type="button"
                      onClick={() =>
                        addItem({
                          id: prod._id,
                          productName: prod.productName,
                          subtitle: prod.material || prod.productType,
                          price: prod.price,
                          quantity: 1,
                          image: thumb,
                          color: prod.color?.[0],
                          size: prod.size?.[0],
                        })
                      }
                      className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-2 text-left hover:bg-white/10 transition-colors"
                    >
                      <img
                        src={thumb}
                        alt={prod.productName}
                        className="h-9 w-9 shrink-0 rounded-lg object-cover object-top"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[11px] font-medium text-white">
                          {prod.productName}
                        </p>
                        <p className="text-[10px] text-brand-gold">
                          {formatCurrency(prod.price)}
                        </p>
                      </div>
                      <Plus className="h-3.5 w-3.5 shrink-0 text-white/60" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-white/10 px-6 py-5 space-y-3">
          <div className="flex items-center justify-between text-xs text-white/70">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-white/80">Total</span>
            <span className="font-serif text-xl font-bold text-white">
              {formatCurrency(subtotal)}
            </span>
          </div>
          <Link
            href="/checkout"
            onClick={closeDrawer}
            className="flex h-11 w-full items-center justify-center rounded-full bg-brand-ivory text-sm font-semibold text-brand-black hover:bg-brand-ivory/90 transition-colors"
          >
            Check out · {formatCurrency(subtotal)}
          </Link>
          <p className="text-center text-[10px] text-white/45">
            Pay with Paystack or complete via WhatsApp Concierge (08021175935).
          </p>
        </div>
      </div>
    </div>
  );
}

