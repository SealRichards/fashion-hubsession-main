"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { CommonQuestionsSection } from "@/components/common/CommonQuestionsSection";
import { Button } from "@/components/ui/button";
import { BRAND_INFO, OCHAKA_IMAGES } from "@/constants/editorial";

const MILESTONES = [
  {
    key: "atelier",
    display: "LAGOS",
    title: "Where creativity meets craftsmanship",
    body: BRAND_INFO.aboutUs,
    detail: BRAND_INFO.promise,
  },
  {
    key: "mission",
    display: "CRAFT",
    title: "Our Mission",
    body: BRAND_INFO.mission,
    detail:
      "Every Aso-oke weave, leather cut, and champagne-gold clasp is inspected in Lagos before reaching your wardrobe.",
  },
  {
    key: "vision",
    display: "VISION",
    title: "Our Vision",
    body: BRAND_INFO.vision,
    detail:
      "Bridging Nigerian artisan heritage with contemporary global luxury across Lagos, Abuja, London, New York, and beyond.",
  },
];

export default function OurStoryPage() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const [activeMilestone, setActiveMilestone] = useState(0);

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });

  // Full-bleed (100% width, 0 radius) at the top, contracting smoothly to a framed 84% box as you scroll down
  const bannerWidth = useTransform(scrollYProgress, [0, 0.35, 0.85, 1], ["100%", "100%", "84%", "84%"]);
  const bannerRadius = useTransform(scrollYProgress, [0, 0.35, 0.85, 1], [0, 0, 28, 28]);

  const currentMilestone = MILESTONES[activeMilestone] ?? MILESTONES[0]!;

  return (
    <StorefrontLayout>
      {/* Top Editorial Hero Header (Matches NOVE /about Screenshot 1) */}
      <section className="w-full px-3 pt-10 pb-8 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl font-serif text-4xl font-bold leading-[1.08] tracking-tight text-brand-black sm:text-5xl lg:text-6xl"
          >
            <span className="block">Crafted in Lagos</span>
            <span className="block text-brand-black/50">worn everywhere</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-md space-y-4"
          >
            <p className="text-sm leading-relaxed text-brand-black/70">
              {BRAND_INFO.statement} {BRAND_INFO.subStatement}
            </p>
            <div className="flex flex-wrap gap-2 text-[11px] font-medium text-brand-black">
              <span className="rounded-full bg-[#EFECE6] px-3 py-1">
                Director <strong className="font-semibold">{BRAND_INFO.owner}</strong>
              </span>
              <span className="rounded-full bg-[#EFECE6] px-3 py-1">
                Studio <strong className="font-semibold">Lagos, Nigeria</strong>
              </span>
              <span className="rounded-full bg-[#EFECE6] px-3 py-1">
                Craft <strong className="font-semibold">Aso-oke &amp; Leather</strong>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scroll-Expanding Full-Width Banner (Matches NOVE /about Screenshots 1 & 2) */}
      <section ref={bannerRef} className="w-full py-4">
        <motion.div
          style={{ width: bannerWidth, borderRadius: bannerRadius }}
          className="mx-auto overflow-hidden bg-brand-black shadow-2xl"
        >
          <img
            src={OCHAKA_IMAGES.heroSlides[0]}
            alt="Fashion Hubsession Atelier Showcase"
            className="h-[52vh] w-full object-cover object-top sm:h-[68vh] lg:h-[78vh]"
          />
        </motion.div>
      </section>

      {/* How Fashion Hubsession Started + Giant Gradient Display (Matches NOVE /about Screenshot 3) */}
      <section className="w-full px-3 py-10 sm:px-6 lg:px-10">
        <div className="rounded-[2rem] bg-[#EFECE6] p-6 sm:p-10 lg:p-14 space-y-14">
          {/* Top 2-Column Split */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-8 lg:col-span-6">
              <div className="space-y-4">
                <h2 className="font-serif text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">
                  How Fashion Hubsession started
                </h2>
                <p className="text-base leading-relaxed text-brand-black/60 sm:text-lg">
                  <strong className="font-semibold text-brand-black">
                    Welcome to Fashion Hubsession, where fashion meets creativity and elegance.
                  </strong>{" "}
                  We are passionate about creating and offering stylish, quality-driven fashion accessories that make every outfit stand out—from hand-loomed Aso-oke and plush velvet to structured leather, shoes, belts, wallets, and purses.
                </p>
              </div>

              {/* 3 White Metric Cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <p className="font-serif text-2xl font-bold text-brand-black">Aso-Oke</p>
                  <p className="mt-1 text-xs leading-relaxed text-brand-black/65">
                    Hand-loomed heritage weaves crafted with modern poise
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <p className="font-serif text-2xl font-bold text-brand-black">Leather</p>
                  <p className="mt-1 text-xs leading-relaxed text-brand-black/65">
                    Supple full-grain leather &amp; evening velvet finishes
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <p className="font-serif text-2xl font-bold text-brand-black">6+</p>
                  <p className="mt-1 text-xs leading-relaxed text-brand-black/65">
                    Curated categories: bags, shoes, belts, wallets &amp; purses
                  </p>
                </div>
              </div>
            </div>

            {/* Right Dual Tall Editorial Images */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <img
                  src={OCHAKA_IMAGES.categories[0]}
                  alt="Fashion Hubsession Craftsmanship"
                  className="aspect-[3/4] h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <img
                  src={OCHAKA_IMAGES.categories[1]}
                  alt="Fashion Hubsession Styling"
                  className="aspect-[3/4] h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Bottom Giant Gradient Display + Milestone Switcher (Matches Screenshot 3 bottom) */}
          <div className="border-t border-brand-black/10 pt-10">
            <div className="mb-6 flex flex-wrap gap-2">
              {MILESTONES.map((m, idx) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setActiveMilestone(idx)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    idx === activeMilestone
                      ? "bg-brand-black text-white"
                      : "bg-white/75 text-brand-black/75 hover:bg-white"
                  }`}
                >
                  {m.title}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentMilestone.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-6">
                  <p className="bg-gradient-to-r from-[#A58B72] via-[#594739] to-[#1A1614] bg-clip-text font-serif text-6xl font-bold tracking-tight text-transparent sm:text-8xl xl:text-9xl">
                    {currentMilestone.display}
                  </p>
                </div>
                <div className="space-y-3 lg:col-span-6">
                  <h3 className="font-serif text-2xl font-bold text-brand-black">
                    {currentMilestone.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-brand-black/75">
                    {currentMilestone.body}
                  </p>
                  <p className="text-xs leading-relaxed text-brand-black/55">
                    {currentMilestone.detail}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Why Choose Fashion Hubsession + Dark Brand Promise Strip */}
      <section className="w-full px-3 py-8 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-[2rem] bg-brand-black p-8 text-brand-ivory sm:p-12 lg:col-span-5">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
                Our Promise
              </p>
              <h2 className="font-serif text-3xl font-bold leading-tight">
                Style. Elegance. Confidence.
              </h2>
              <p className="text-sm leading-relaxed text-white/75">{BRAND_INFO.promise}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="ivory" className="rounded-full px-6">
                <Link href="/shop" className="gap-2">
                  Explore Collection
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-white/25 text-brand-ivory hover:bg-white/10"
              >
                <Link href="/contact">Write to us</Link>
              </Button>
            </div>
          </div>

          <div className="rounded-[2rem] border border-brand-black/10 bg-white p-8 sm:p-12 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-taupe">
              The Fashion Hubsession Standard
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-brand-black">
              Why Choose Fashion Hubsession?
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {BRAND_INFO.whyChoose.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 rounded-2xl bg-[#F5F2EC] p-4 text-sm font-medium text-brand-black"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-black text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reusable NOVE Common Questions FAQ Section */}
      <CommonQuestionsSection />
    </StorefrontLayout>
  );
}
