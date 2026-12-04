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

  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-brand-black/10 bg-white shadow-sm transition-all hover:shadow-md">
      <Link href={`/shop/${product._id}`} className="relative aspect-[4/5] overflow-hidden bg-brand-ivory">
        <img
          src={image}
          alt={product.productName}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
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

        <div className="mt-4 flex items-center justify-between">
          <span className="text-base font-bold text-brand-black">
            {formatCurrency(product.price)}
          </span>
          <button
            type="button"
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
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-black px-4 py-2 text-xs font-medium text-brand-ivory hover:bg-brand-black/85"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-brand-gold" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

