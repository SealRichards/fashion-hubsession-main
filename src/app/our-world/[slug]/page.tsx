"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Calendar, MapPin, MessageCircle } from "lucide-react";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { CommonQuestionsSection } from "@/components/common/CommonQuestionsSection";
import { Button } from "@/components/ui/button";
import { BRAND_INFO, OCHAKA_IMAGES, OUR_WORLD_SECTIONS } from "@/constants/editorial";

export default function OurWorldDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const bannerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });
  const bannerWidth = useTransform(scrollYProgress, [0, 0.35, 0.85, 1], ["100%", "100%", "84%", "84%"]);
  const bannerRadius = useTransform(scrollYProgress, [0, 0.35, 0.85, 1], [0, 0, 28, 28]);

  const section = OUR_WORLD_SECTIONS.find((s) => s.slug === params.slug);
  if (!section) notFound();

  const experienceCards = [
    {
      title: "Feel the hand-loomed weave",
      caption: "Experience authentic Yoruba Aso-oke and supple leather textures up close.",
      image: OCHAKA_IMAGES.categories[0] ?? "",
    },
    {
      title: "Explore bespoke colourways",
      caption: "Pair traditional motifs with contemporary metallic & champagne-gold finishes.",
      image: OCHAKA_IMAGES.categories[1] ?? "",
    },
    {
      title: "Styled for every occasion",
      caption: "From Lagos owambe celebrations to effortless everyday elegance.",
      image: OCHAKA_IMAGES.categories[2] ?? "",
    },
    {
      title: "Heirloom finishing",
      caption: "Inspect every stitch, lining, and dust-bag detail crafted in our studio.",
      image: OCHAKA_IMAGES.categories[3] ?? "",
    },
  ];

  return (
    <StorefrontLayout>
      {/* Top NOVE Showroom-Style Header */}
      <section className="w-full px-3 pt-10 pb-8 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-taupe">
              Our World · {section.eyebrow}
            </p>
            <h1 className="max-w-3xl font-serif text-4xl font-bold leading-[1.08] tracking-tight text-brand-black sm:text-5xl lg:text-6xl">
              {section.title}
              <span className="block text-brand-black/50">{section.subtitle}</span>
            </h1>
          </div>

          <div className="max-w-md space-y-4">
            <p className="text-sm leading-relaxed text-brand-black/70">{section.lead}</p>
            <div className="flex flex-wrap gap-2 text-[11px] font-medium text-brand-black">
              {section.highlights.map((h) => (
                <span key={h.label} className="rounded-full bg-[#EFECE6] px-3 py-1">
                  {h.label} <strong className="font-semibold">{h.value}</strong>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width Hero Visual (Full-bleed at top, contracts to framed box on scroll) */}
      </section>
      <section ref={bannerRef} className="w-full pb-8">
        <motion.div
          style={{ width: bannerWidth, borderRadius: bannerRadius }}
          className="mx-auto overflow-hidden bg-brand-black shadow-2xl"
        >
          <img
            src={section.image}
            alt={section.title}
            className="h-[52vh] w-full object-cover object-top sm:h-[68vh]"
          />
        </motion.div>
      </section>

      {/* Section 1: What you can experience (Matches NOVE /showroom "What you can try before you buy") */}
      <section className="w-full px-3 py-12 sm:px-6 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-taupe">
          Experience
        </p>
        <h2 className="mt-3 max-w-2xl font-serif text-4xl font-bold leading-[1.05] text-brand-black md:text-5xl">
          What makes {section.title.toLowerCase()} distinct
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {experienceCards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="overflow-hidden rounded-3xl border border-brand-black/10 bg-white pb-5 shadow-sm"
            >
              <div className="h-52 overflow-hidden bg-[#F5F2EC]">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
              </div>
              <h3 className="mt-6 px-4 font-serif text-xl font-bold leading-snug text-brand-black">
                {card.title}
              </h3>
              <p className="mt-2 px-4 text-xs leading-relaxed text-brand-black/65">
                {card.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Section 2: Inside {section.title} (Matches NOVE /showroom "Inside the showroom") */}
      <section className="w-full px-3 py-8 sm:px-6 lg:px-10">
        <div className="rounded-[2rem] bg-brand-black p-8 text-brand-ivory sm:p-12 lg:p-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
            {section.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-4xl font-bold leading-[1.05] md:text-5xl">
            Inside {section.title}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 text-sm leading-relaxed text-white/80 sm:text-base lg:col-span-7">
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <div className="pt-4 flex flex-wrap gap-3">
                <Button asChild variant="ivory" className="rounded-full px-6">
                  <Link href="/shop" className="gap-2">
                    Shop Handcrafted Pieces
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full border-white/25 text-brand-ivory hover:bg-white/10"
                >
                  <Link href="/blog">Read the Journal</Link>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 lg:col-span-5">
              {section.highlights.map((h) => (
                <div
                  key={h.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <p className="text-[11px] uppercase tracking-widest text-brand-gold">
                    {h.label}
                  </p>
                  <p className="mt-1 font-serif text-xl font-bold text-white">{h.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Where to find us (Matches NOVE /showroom "Where to find us") */}
      <section className="w-full px-3 py-12 sm:px-6 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-taupe">
          Concierge
        </p>
        <h2 className="mt-3 font-serif text-4xl font-bold leading-[1.05] text-brand-black md:text-5xl">
          Where to find us
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-brand-black/10 bg-white p-7 shadow-sm">
            <MapPin className="h-5 w-5 text-brand-gold" />
            <h3 className="mt-5 font-serif text-xl font-bold text-brand-black">Find us</h3>
            <p className="mt-2 text-xs leading-relaxed text-brand-black/65">
              Lagos, Nigeria — dispatching nationwide across all 36 states and worldwide via DHL / FedEx.
            </p>
          </div>

          <div className="rounded-3xl border border-brand-black/10 bg-white p-7 shadow-sm">
            <Calendar className="h-5 w-5 text-brand-gold" />
            <h3 className="mt-5 font-serif text-xl font-bold text-brand-black">
              Book a bespoke request
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-brand-black/65">
              Request custom Aso-oke pairings, bridal sets, or corporate luxury gifting directly with our studio.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-black underline underline-offset-4"
            >
              Write to us
            </Link>
          </div>

          <div className="rounded-3xl border border-brand-black/10 bg-white p-7 shadow-sm">
            <MessageCircle className="h-5 w-5 text-brand-gold" />
            <h3 className="mt-5 font-serif text-xl font-bold text-brand-black">Talk to us</h3>
            <p className="mt-2 text-xs leading-relaxed text-brand-black/65">
              Reach {BRAND_INFO.owner} &amp; team on WhatsApp {BRAND_INFO.whatsappDisplay} or {BRAND_INFO.email}.
            </p>
            <a
              href={`https://wa.me/${BRAND_INFO.whatsappInternational}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-black underline underline-offset-4"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <CommonQuestionsSection />
    </StorefrontLayout>
  );
}
