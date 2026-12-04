"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { OCHAKA_IMAGES } from "@/constants/editorial";
import { useBlogs } from "@/hooks";
import { formatDate } from "@/utils/formatters";

const CATEGORIES = ["All", "Style Guide", "Craftsmanship", "Press & Events", "Care Guide"];

export default function BlogListingPage() {
  const [category, setCategory] = useState("All");
  const { data: blogs = [], isLoading } = useBlogs(category);

  return (
    <StorefrontLayout>
      <div className="w-full px-3 pt-10 pb-16 sm:px-6 lg:px-10 space-y-12">
        {/* Editorial Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-taupe">
              Fashion Hubsession Journal
            </p>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-brand-black sm:text-5xl lg:text-6xl">
              Stories, craft &amp;{" "}
              <span className="text-brand-black/50">editorial notes</span>
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                  category === cat
                    ? "bg-brand-black text-white"
                    : "bg-[#EFECE6] text-brand-black/80 hover:bg-[#E5E0D7]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[0, 1, 2].map((n) => (
              <div key={n} className="h-96 animate-pulse rounded-3xl bg-white/70" />
            ))}
          </div>
        ) : blogs.length === 0 ? (
          <div className="rounded-[2rem] bg-brand-black p-12 text-center text-brand-ivory">
            <h2 className="font-serif text-2xl font-bold">New Editorial Stories Coming Soon</h2>
            <p className="mt-2 text-sm text-white/70">
              Explore Our World to discover our Lagos atelier, hand-loomed Aso-oke craft, and press features.
            </p>
            <Link
              href="/our-world/our-craft"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-brand-black"
            >
              Explore Our World
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((post, idx) => (
              <motion.article
                key={post._id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-brand-black/10 bg-white p-4 shadow-sm transition hover:shadow-md"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F5F2EC]"
                >
                  <img
                    src={post.coverImage || OCHAKA_IMAGES.editorial.press}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-brand-black">
                    {post.category}
                  </span>
                </Link>
                <div className="mt-4 flex flex-1 flex-col justify-between space-y-3 px-1 pb-2">
                  <div className="space-y-2">
                    <p className="text-[11px] text-brand-taupe">
                      {formatDate(post.publishedAt || post.createdAt)} · {post.readTime}
                    </p>
                    <Link href={`/blog/${post.slug}`}>
                      <h2 className="font-serif text-xl font-bold text-brand-black group-hover:underline">
                        {post.title}
                      </h2>
                    </Link>
                    <p className="line-clamp-2 text-xs leading-relaxed text-brand-black/65">
                      {post.excerpt}
                    </p>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-black"
                  >
                    Read article <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </StorefrontLayout>
  );
}

