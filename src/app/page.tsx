"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { CommonQuestionsSection } from "@/components/common/CommonQuestionsSection";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/shop/ProductCard";
import {
  BRAND_INFO,
  OCHAKA_IMAGES,
  OUR_WORLD_SECTIONS,
} from "@/constants/editorial";
import { useProducts } from "@/hooks";
import { formatCurrency } from "@/utils/formatters";

const HERO_SPOTLIGHTS = [
  {
    title: "Aso-Oke Atelier",
    subtitle: "Hand-loomed signature edition",
    price: 145000,
    image: OCHAKA_IMAGES.heroSlides[0],
    href: "/shop",
  },
  {
    title: "Lagos Velvet Edit",
    subtitle: "Evening poise & gold hardware",
    price: 120000,
    image: OCHAKA_IMAGES.heroSlides[1],
    href: "/shop",
  },
  {
    title: "Omodunni Capsule",
    subtitle: "Limited seasonal craftsmanship",
    price: 165000,
    image: OCHAKA_IMAGES.heroSlides[2],
    href: "/shop",
  },
];

export default function HomePage() {
  const { data: products = [] } = useProducts({ featured: true });
  const { data: allProducts = [] } = useProducts();
  const displayProducts = (products.length > 0 ? products : allProducts).slice(0, 4);

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SPOTLIGHTS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentSpotlight = HERO_SPOTLIGHTS[activeSlide] ?? HERO_SPOTLIGHTS[0]!;

  return (
    <StorefrontLayout>
      {/* Full-Width NOVE Split-Screen Hero (Matches Screenshots 2 & 3) */}
      <section className="w-full px-3 pt-3 pb-12">
        <div className="grid w-full grid-cols-1 gap-3 lg:grid-cols-12">
          {/* Left White Editorial Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="flex min-h-[72vh] flex-col justify-between rounded-3xl bg-white p-8 pt-24 sm:p-12 sm:pt-28 lg:col-span-6 lg:min-h-[92vh] lg:p-14 lg:pt-28"
          >
            <div className="my-auto space-y-6">
              <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-brand-black sm:text-5xl xl:text-6xl">
                <span className="block">Elevate Your Style,</span>
                <span className="mt-2 flex flex-wrap items-center gap-3 text-brand-black/55">
                  <span>loved by</span>
                  <span className="inline-flex items-center -space-x-2.5 rounded-full bg-brand-ivory px-2.5 py-1.5 shadow-inner">
                    {OCHAKA_IMAGES.avatars.map((avatar, idx) => (
                      <img
                        key={avatar}
                        src={avatar}
                        alt={`Fashion Hubsession client ${idx + 1}`}
                        className="h-9 w-9 rounded-full border-2 border-white object-cover"
                      />
                    ))}
                  </span>
                  <span className="text-brand-black">1,284 clients.</span>
                </span>
              </h1>

              <p className="max-w-lg text-sm leading-relaxed text-brand-black/65 sm:text-base">
                {BRAND_INFO.heroSubheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button asChild size="lg" className="rounded-full bg-brand-black px-7 text-white hover:bg-brand-black/90">
                  <Link href="/shop" className="gap-2">
                    Shop Collection
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  size="lg"
                  className="rounded-full bg-[#EFECE6] px-7 text-brand-black hover:bg-[#E5E0D7]"
                >
                  <Link href="/gift-cards">Send a Gift Card</Link>
                </Button>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3 text-xs text-brand-black/65">
              <div className="flex items-center gap-0.5 text-brand-black">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="h-3.5 w-3.5 fill-brand-black" />
                ))}
              </div>
              <span className="font-medium text-brand-black">4.9 from 1,284 reviews</span>
              <span>·</span>
              <span>Nationwide Nigeria &amp; Global Delivery</span>
            </div>
          </motion.div>

          {/* Right Full-Bleed Animated Visual Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative min-h-[58vh] overflow-hidden rounded-3xl bg-brand-black lg:col-span-6 lg:min-h-[92vh]"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSpotlight.image}
                src={currentSpotlight.image}
                alt={currentSpotlight.title}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />

            {/* Floating Glassmorphic Spotlight Card (Matches NOVE Screenshot 2 & 3) */}
            <div className="absolute bottom-5 right-5 left-5 sm:left-auto sm:w-80">
              <Link
                href={currentSpotlight.href}
                className="block rounded-2xl border border-white/25 bg-black/55 p-3 text-white shadow-2xl backdrop-blur-md transition hover:bg-black/70"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={currentSpotlight.image}
                    alt={currentSpotlight.title}
                    className="h-14 w-14 shrink-0 rounded-xl object-cover object-top"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{currentSpotlight.title}</p>
                    <p className="truncate text-[11px] text-white/75">{currentSpotlight.subtitle}</p>
                    <p className="mt-0.5 text-xs font-medium text-brand-gold">
                      {formatCurrency(currentSpotlight.price)}
                    </p>
                  </div>
                </div>
              </Link>
              <div className="mt-2.5 flex items-center justify-end gap-1.5 pr-1">
                {HERO_SPOTLIGHTS.map((item, idx) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`View ${item.title}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeSlide ? "w-5 bg-white" : "w-1.5 bg-white/45 hover:bg-white/75"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Full-Width Curated Categories Bento */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="w-full px-3 py-12 sm:px-6 lg:px-10"
      >
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-taupe">
              Curated Categories
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">
              Crafted for Every Occasion
            </h2>
          </div>
          <Link href="/shop" className="text-sm font-medium underline underline-offset-4">
            View all pieces
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Signature Edit", sub: "Aso-oke, Leather & Velvet", href: "/shop", img: OCHAKA_IMAGES.categories[0] },
            { title: "Stylish Footwear", sub: "Sophistication & Comfort", href: "/shop?productType=shoes", img: OCHAKA_IMAGES.categories[1] },
            { title: "Purses & Wallets", sub: "Everyday & Evening Poise", href: "/shop?productType=purses", img: OCHAKA_IMAGES.categories[2] },
            { title: "Belts & Accessories", sub: "The Finishing Statement", href: "/shop?productType=belts", img: OCHAKA_IMAGES.categories[3] },
          ].map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <Link
                href={cat.href}
                className="group relative block h-80 overflow-hidden rounded-3xl bg-brand-black"
              >
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="h-full w-full object-cover object-top opacity-85 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[11px] uppercase tracking-widest text-brand-gold">{cat.sub}</p>
                  <h3 className="mt-1 font-serif text-xl font-bold text-brand-ivory">{cat.title}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Full-Width Featured Collection */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="w-full px-3 py-12 sm:px-6 lg:px-10"
      >
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-taupe">
              Signature Pieces
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">Featured Collection</h2>
          </div>
          <Link href="/shop" className="text-sm font-medium underline underline-offset-4">
            Explore full shop
          </Link>
        </div>

        {displayProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {displayProducts.map((p, idx) => (
              <ProductCard key={p._id} product={p} index={idx} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-brand-black/10 bg-white p-12 text-center">
            <h3 className="font-serif text-2xl font-bold">New Handcrafted Pieces Arriving</h3>
            <p className="mt-2 text-sm text-brand-taupe">
              Explore our shop or order bespoke Aso-oke &amp; leather pieces via WhatsApp.
            </p>
            <Button asChild className="mt-5 rounded-full">
              <Link href="/shop">Browse Storefront</Link>
            </Button>
          </div>
        )}
      </motion.section>

      {/* Full-Width Dark Our World Editorial Strip */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="w-full px-3 py-8 sm:px-6 lg:px-10"
      >
        <div className="rounded-[2rem] bg-brand-black p-8 text-brand-ivory sm:p-12 lg:p-16">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
                Our World
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">
                Heritage, Craft &amp; Global Presence
              </h2>
            </div>
            <Link href="/our-story" className="text-sm text-brand-gold underline underline-offset-4">
              Read Our Story
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OUR_WORLD_SECTIONS.map((sec, idx) => (
              <motion.div
                key={sec.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <Link
                  href={`/our-world/${sec.slug}`}
                  className="group relative block h-72 overflow-hidden rounded-2xl border border-white/10"
                >
                  <img
                    src={sec.image}
                    alt={sec.title}
                    className="h-full w-full object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-brand-gold">
                      {sec.eyebrow}
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-bold">{sec.title}</h3>
                    <p className="mt-1 line-clamp-2 text-xs text-white/75">{sec.subtitle}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Full-Width Brand Promise Strip */}
      <section className="w-full px-3 pt-6 pb-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 rounded-3xl border border-brand-black/10 bg-white p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-taupe">
              {BRAND_INFO.statement}
            </p>
            <h2 className="font-serif text-3xl font-bold leading-tight">
              {BRAND_INFO.subStatement}
            </h2>
            <p className="text-sm leading-relaxed text-brand-taupe">{BRAND_INFO.promise}</p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {BRAND_INFO.whyChoose.map((reason) => (
              <div
                key={reason}
                className="flex items-center gap-3 rounded-2xl bg-brand-ivory px-4 py-3 text-xs font-medium text-brand-black"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-brand-gold" />
                <span>{reason}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reusable NOVE Common Questions FAQ Bento Section */}
      <CommonQuestionsSection />
    </StorefrontLayout>
  );
}
