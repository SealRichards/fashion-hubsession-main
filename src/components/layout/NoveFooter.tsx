"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FHLogo } from "@/components/brand/FHLogo";
import { BRAND_INFO, OUR_WORLD_SECTIONS } from "@/constants/editorial";
import { useSubscribeNewsletter } from "@/hooks";

export function NoveFooter() {
  const [email, setEmail] = useState("");
  const subscribe = useSubscribeNewsletter();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    await subscribe.mutateAsync({ email, source: "footer" });
    setEmail("");
  };

  return (
    <footer className="bg-brand-black text-brand-ivory">
      <div className="w-full px-3 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand + Newsletter */}
          <div className="space-y-5 lg:col-span-4">
            <FHLogo variant="dark" />
            <p className="max-w-sm text-xs leading-relaxed text-brand-ivory/70">
              {BRAND_INFO.statement} {BRAND_INFO.subStatement}
            </p>
            <form onSubmit={handleSubscribe} className="flex max-w-sm gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Join the VIP Circle (email)"
                className="h-10 flex-1 rounded-full border border-white/15 bg-white/5 px-4 text-xs text-brand-ivory placeholder:text-white/45 focus:border-brand-gold focus:outline-none"
              />
              <button
                type="submit"
                disabled={subscribe.isPending}
                className="h-10 rounded-full bg-brand-gold px-5 text-xs font-semibold text-brand-black hover:bg-brand-gold/90"
              >
                {subscribe.isPending ? "..." : "Join"}
              </button>
            </form>
          </div>

          {/* Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div className="space-y-3 text-xs">
              <p className="font-semibold uppercase tracking-widest text-brand-gold">
                Shop
              </p>
              <ul className="space-y-2 text-brand-ivory/75">
                <li><Link href="/shop" className="hover:text-white">All Pieces</Link></li>
                <li><Link href="/shop?productType=bags" className="hover:text-white">Handcrafted Bags</Link></li>
                <li><Link href="/shop?productType=shoes" className="hover:text-white">Shoes</Link></li>
                <li><Link href="/shop?productType=purses" className="hover:text-white">Purses &amp; Wallets</Link></li>
                <li><Link href="/gift-cards" className="hover:text-white">Gift Cards</Link></li>
              </ul>
            </div>

            <div className="space-y-3 text-xs">
              <p className="font-semibold uppercase tracking-widest text-brand-gold">
                Our World
              </p>
              <ul className="space-y-2 text-brand-ivory/75">
                <li><Link href="/our-story" className="hover:text-white">Our Story</Link></li>
                <li><Link href="/blog" className="hover:text-white">Journal &amp; Blog</Link></li>
                {OUR_WORLD_SECTIONS.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/our-world/${s.slug}`} className="hover:text-white">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 text-xs">
              <p className="font-semibold uppercase tracking-widest text-brand-gold">
                Support
              </p>
              <ul className="space-y-2 text-brand-ivory/75">
                <li><Link href="/help" className="hover:text-white">Help &amp; Care</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
                <li><Link href="/track-order" className="hover:text-white">Track Order</Link></li>
                <li><Link href="/account" className="hover:text-white">My Account</Link></li>
                <li>
                  <a
                    href={`https://wa.me/${BRAND_INFO.whatsappInternational}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white"
                  >
                    WhatsApp: {BRAND_INFO.whatsappDisplay}
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-xs">
              <p className="font-semibold uppercase tracking-widest text-brand-gold">
                Legal
              </p>
              <ul className="space-y-2 text-brand-ivory/75">
                <li>
                  <Link href="/terms-and-conditions" className="hover:text-white">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/refund-policy" className="hover:text-white">
                    Refund Policy
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-brand-ivory/55 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_INFO.name}. Curated by {BRAND_INFO.owner}.
          </p>
          <p>Instagram: {BRAND_INFO.instagram} &bull; {BRAND_INFO.email}</p>
        </div>
      </div>
    </footer>
  );
}

