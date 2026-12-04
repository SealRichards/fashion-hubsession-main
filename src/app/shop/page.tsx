"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { ProductCard } from "@/components/shop/ProductCard";
import { Input } from "@/components/ui/input";
import { CustomSelect } from "@/components/ui/custom-select";
import { useProducts } from "@/hooks";

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [productType, setProductType] = useState("all");
  const [material, setMaterial] = useState("");
  const [sort, setSort] = useState("newest");

  const { data: products = [], isLoading } = useProducts({
    search: search || undefined,
    productType: productType !== "all" ? productType : undefined,
    material: material || undefined,
    sort,
  });

  const filtered = useMemo(() => products, [products]);

  return (
    <StorefrontLayout>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-taupe">
            Fashion Hubsession Store
          </p>
          <h1 className="font-serif text-4xl font-bold">Handcrafted Collection</h1>
          <p className="max-w-2xl text-sm text-brand-taupe">
            Aso-oke bags, supple leather silhouettes, velvet clutches, shoes, belts, wallets, and purses.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 rounded-2xl border border-brand-black/10 bg-white p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-brand-taupe" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search bags, Aso-oke, leather, shoes..."
              className="pl-10"
            />
          </div>

          <div className="sm:w-48">
            <CustomSelect
              value={productType}
              onValueChange={setProductType}
              options={[
                { value: "all", label: "All Categories" },
                { value: "bags", label: "Handcrafted Bags" },
                { value: "shoes", label: "Shoes" },
                { value: "belts", label: "Belts" },
                { value: "wallets", label: "Wallets" },
                { value: "purses", label: "Purses" },
                { value: "accessories", label: "Accessories" },
              ]}
            />
          </div>

          <div className="sm:w-40">
            <CustomSelect
              value={material}
              onValueChange={setMaterial}
              options={[
                { value: "", label: "All Materials" },
                { value: "Aso-oke", label: "Aso-oke" },
                { value: "Leather", label: "Leather" },
                { value: "Velvet", label: "Velvet" },
              ]}
            />
          </div>

          <div className="sm:w-44">
            <CustomSelect
              value={sort}
              onValueChange={setSort}
              options={[
                { value: "newest", label: "Newest" },
                { value: "popular", label: "Most Popular" },
                { value: "price-asc", label: "Price: Low to High" },
                { value: "price-desc", label: "Price: High to Low" },
              ]}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-96 animate-pulse rounded-3xl bg-white/60" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-3xl border border-brand-black/10 bg-white p-12 text-center">
            <h2 className="font-serif text-2xl font-bold">No matching pieces found</h2>
            <p className="mt-2 text-sm text-brand-taupe">
              Try clearing your filters or search term.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((product, idx) => (
              <ProductCard key={product._id} product={product} index={idx} />
            ))}
          </div>
        )}
      </div>
    </StorefrontLayout>
  );
}

