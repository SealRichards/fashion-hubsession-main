"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { Heart, MessageCircle, ShoppingBag, Star } from "lucide-react";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { ProductDetailSkeleton } from "@/components/Skeletons";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { BRAND_INFO, CURATED_SHOWCASE_IMAGES } from "@/constants/editorial";
import {
  useAddReview,
  useLoggedInUser,
  useProductDetail,
  useProductReviews,
  useToggleWishlist,
} from "@/hooks";
import { useCartStore } from "@/store/useCartStore";
import { formatCurrency, formatDate } from "@/utils/formatters";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const { data: product, isLoading } = useProductDetail(params.id);
  const { data: reviews = [] } = useProductReviews(params.id);
  const { data: user } = useLoggedInUser();
  const toggleWishlist = useToggleWishlist();
  const addReview = useAddReview();
  const { addItem } = useCartStore();

  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  if (isLoading) {
    return (
      <StorefrontLayout>
        <ProductDetailSkeleton />
      </StorefrontLayout>
    );
  }

  if (!product) {
    return (
      <StorefrontLayout>
        <div className="mx-auto max-w-4xl px-4 py-20 text-center">
          <h1 className="font-serif text-3xl font-bold">Piece not found</h1>
        </div>
      </StorefrontLayout>
    );
  }

  const images =
    product.attachments && product.attachments.length > 0
      ? product.attachments
      : [CURATED_SHOWCASE_IMAGES[0] || ""];
  const color = selectedColor || product.color?.[0] || "";
  const size = selectedSize || product.size?.[0] || "";

  const whatsappDirectUrl = `https://wa.me/${BRAND_INFO.whatsappInternational}?text=${encodeURIComponent(
    `Hello Fashion Hubsession! I am interested in "${product.productName}" (${formatCurrency(product.price)}).`,
  )}`;

  return (
    <StorefrontLayout>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Gallery */}
          <div className="space-y-3 lg:col-span-6">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-brand-black/10 bg-white">
              <img
                src={images[selectedImg] || images[0]}
                alt={product.productName}
                className="h-full w-full object-cover object-top"
              />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2.5">
                {images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSelectedImg(i)}
                    className={`aspect-square overflow-hidden rounded-2xl border-2 ${
                      selectedImg === i ? "border-brand-gold" : "border-transparent"
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-taupe">
                {product.collectionName || "FH Signatures"} · {product.material || "Handcrafted"}
              </p>
              <h1 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
                {product.productName}
              </h1>
              <p className="mt-3 text-2xl font-bold text-brand-black">
                {formatCurrency(product.price)}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-brand-black/80">
              {product.description}
            </p>

            {product.color && product.color.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider">Color</p>
                <div className="flex flex-wrap gap-2">
                  {product.color.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedColor(c)}
                      className={`rounded-full border px-4 py-1.5 text-xs font-medium ${
                        color === c
                          ? "border-brand-black bg-brand-black text-brand-ivory"
                          : "border-brand-black/20 bg-white"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.size && product.size.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.size.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedSize(s)}
                      className={`rounded-full border px-4 py-1.5 text-xs font-medium ${
                        size === s
                          ? "border-brand-black bg-brand-black text-brand-ivory"
                          : "border-brand-black/20 bg-white"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                  product.availabilityStatus === "pre_order"
                    ? "bg-amber-100 text-amber-900"
                    : "bg-emerald-100 text-emerald-900"
                }`}
              >
                {product.availabilityStatus === "pre_order"
                  ? "Pre-Order Only"
                  : "Available in Store"}
              </span>
              {product.quantity <= 0 ? (
                <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-800">
                  Out of Stock
                </span>
              ) : product.quantity < 5 ? (
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-orange-800">
                  Only {product.quantity} left in stock
                </span>
              ) : null}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                type="button"
                size="lg"
                className="flex-1 gap-2"
                disabled={
                  product.quantity <= 0 && product.availabilityStatus !== "pre_order"
                }
                onClick={() =>
                  addItem({
                    id: product._id,
                    productName: product.productName,
                    subtitle: product.material || product.productType,
                    price: product.price,
                    quantity: 1,
                    image: images[0] || "",
                    color,
                    size,
                  })
                }
              >
                <ShoppingBag className="h-4 w-4 text-brand-gold" />
                {product.quantity <= 0 && product.availabilityStatus !== "pre_order"
                  ? "Sold Out"
                  : product.availabilityStatus === "pre_order"
                    ? "Pre-Order Piece"
                    : "Add to Bag"}
              </Button>

              {user && (
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  onClick={() => toggleWishlist.mutate(product._id)}
                  aria-label="Toggle wishlist"
                >
                  <Heart className="h-4 w-4" />
                </Button>
              )}
            </div>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-brand-black/20 bg-white py-3 text-xs font-semibold hover:bg-brand-black/5"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              Ask or Order via WhatsApp Concierge
            </a>

            {product.careInstructions && (
              <div className="rounded-2xl border border-brand-black/10 bg-white p-4 text-xs text-brand-black/75">
                <strong className="text-brand-black">Care Guide:</strong>{" "}
                {product.careInstructions}
              </div>
            )}
          </div>
        </div>

        {/* Reviews */}
        <section className="space-y-6 border-t border-brand-black/10 pt-10">
          <h2 className="font-serif text-2xl font-bold">
            Customer Reviews ({reviews.length})
          </h2>

          {user && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!reviewText.trim()) return;
                await addReview.mutateAsync({
                  productId: product._id,
                  rating,
                  review: reviewText,
                });
                setReviewText("");
              }}
              className="space-y-3 rounded-2xl border border-brand-black/10 bg-white p-5 max-w-xl"
            >
              <div className="flex items-center gap-2 text-xs font-medium">
                <span>Rating:</span>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRating(n)}
                    className={n <= rating ? "text-brand-gold" : "text-gray-300"}
                  >
                    <Star className="h-4 w-4 fill-current" />
                  </button>
                ))}
              </div>
              <Textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Share your thoughts on the craftsmanship..."
              />
              <Button type="submit" size="sm" disabled={addReview.isPending}>
                {addReview.isPending ? "Submitting..." : "Post Review"}
              </Button>
            </form>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {reviews.map((rev) => (
              <div
                key={rev._id}
                className="rounded-2xl border border-brand-black/10 bg-white p-5 space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold">
                    {rev.user?.firstName} {rev.user?.lastName}
                  </span>
                  <span className="text-brand-gold font-bold">{rev.rating}/5 ★</span>
                </div>
                <p className="text-sm text-brand-black/80">{rev.review}</p>
                <p className="text-[11px] text-brand-taupe">{formatDate(rev.createdAt)}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </StorefrontLayout>
  );
}

