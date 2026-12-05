"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { formatCurrency } from "@/utils/formatters";
import { useCartStore } from "@/store/useCartStore";
import { OCHAKA_IMAGES } from "@/constants/editorial";
import type { Product } from "@/types";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addItem } = useCartStore();
  const image =
    product.attachments?.[0] ??
    OCHAKA_IMAGES.products[index % OCHAKA_IMAGES.products.length] ??
    OCHAKA_IMAGES.products[0]!;

  const isPreOrder = product.availabilityStatus === "pre_order";
  const isOutOfStock = product.quantity <= 0;
  const isLowStock = product.quantity > 0 && product.quantity < 5;

  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-brand-black/10 bg-white shadow-sm transition-all hover:shadow-md">
      <Link href={`/shop/${product._id}`} className="relative aspect-[4/5] overflow-hidden bg-brand-ivory">
        <img
          src={image}
          alt={product.productName}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        {product.material && (
          <span className="absolute left-3.5 top-3.5 rounded-full bg-brand-black/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-gold">
            {product.material}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-brand-taupe">
            {product.collectionName || product.productType}
          </p>
          <Link
            href={`/shop/${product._id}`}
            className="mt-1 block font-serif text-lg font-semibold text-brand-black hover:underline"
          >
            {product.productName}
          </Link>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
              isPreOrder
                ? "bg-amber-100 text-amber-900"
                : "bg-emerald-100 text-emerald-900"
            }`}
          >
            {isPreOrder ? "Pre-Order Only" : "Available in Store"}
          </span>
          {isOutOfStock ? (
            <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-red-800">
              Out of Stock
            </span>
          ) : isLowStock ? (
            <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-orange-800">
              Only {product.quantity} left
            </span>
          ) : null}
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-base font-bold text-brand-black">
            {formatCurrency(product.price)}
          </span>
          <button
            type="button"
            disabled={isOutOfStock && !isPreOrder}
            onClick={() =>
              addItem({
                id: product._id,
                productName: product.productName,
                subtitle: product.material || product.productType,
                price: product.price,
                quantity: 1,
                image,
                color: product.color?.[0],
                size: product.size?.[0],
              })
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-black px-4 py-2 text-xs font-medium text-brand-ivory hover:bg-brand-black/85 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-brand-gold" />
            {isOutOfStock && !isPreOrder ? "Sold Out" : isPreOrder ? "Pre-Order" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

