"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, ShoppingBag, User, X } from "lucide-react";
import { FHLogo } from "@/components/brand/FHLogo";
import { OUR_WORLD_SECTIONS } from "@/constants/editorial";
import { useCartStore } from "@/store/useCartStore";
import { useLoggedInUser } from "@/hooks";

export function NoveHeader() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [pillMenuOpen, setPillMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { items, openDrawer } = useCartStore();
  const { data: user } = useLoggedInUser();

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top Full-Width Transparent Overlay Header (NOVE Screenshot 3) */}
      <AnimatePresence>
        {!scrolled && (
          <motion.header
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-8 lg:px-10"
            onMouseLeave={() => setMegaOpen(false)}
          >
            <div className="flex h-14 w-full items-center justify-between">
              {/* Left: Brand Logo + Inline Public Navigation */}
              <div className="flex items-center gap-8">
                <Link href="/" className="shrink-0">
                  <FHLogo />
                </Link>

                <nav className="hidden items-center gap-6 text-[13px] font-medium text-brand-black/85 lg:flex">
                  <Link href="/shop" className="transition-colors hover:text-brand-black">
                    Shop
                  </Link>
                  <Link href="/our-story" className="transition-colors hover:text-brand-black">
                    Our Story
                  </Link>

                  <div className="relative">
                    <button
                      type="button"
                      onMouseEnter={() => setMegaOpen(true)}
                      onClick={() => setMegaOpen((p) => !p)}
                      className="flex items-center gap-1 py-2 transition-colors hover:text-brand-black"
                      aria-expanded={megaOpen}
                    >
                      <span>Our World</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${megaOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>

                  <Link href="/help" className="transition-colors hover:text-brand-black">
                    Help
                  </Link>
                  <Link href="/gift-cards" className="transition-colors hover:text-brand-black">
                    Gift Cards
                  </Link>
                  <Link href="/blog" className="transition-colors hover:text-brand-black">
                    Blog
                  </Link>
                  <Link href="/contact" className="transition-colors hover:text-brand-black">
                    Contact
                  </Link>
                </nav>
              </div>

              {/* Right: Track Order, Account & Black Bag Pill */}
              <div className="flex items-center gap-2.5">
                <Link
                  href="/track-order"
                  className="hidden rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-medium text-brand-black backdrop-blur-sm transition hover:bg-white sm:inline-flex"
                >
                  Track Order
                </Link>

                <Link
                  href={user ? "/account" : "/login"}
                  className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 text-xs font-medium text-brand-black backdrop-blur-sm transition hover:bg-white"
                  aria-label="Account"
                >
                  {user ? (
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-black text-[10px] font-bold text-brand-gold">
                      {user.avatar?.url ? (
                        <img
                          src={user.avatar.url}
                          alt={user.firstName}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`
                      )}
                    </span>
                  ) : (
                    <User className="h-3.5 w-3.5" />
                  )}
                  <span className="hidden sm:inline">{user ? user.firstName : "Account"}</span>
                </Link>

                <button
                  type="button"
                  onClick={openDrawer}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-black px-4 py-1.5 text-xs font-medium text-brand-ivory shadow-sm transition hover:bg-brand-black/90"
                  aria-label="Open bag"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-brand-gold" />
                  <span>Bag</span>
                  <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-brand-black">
                    {totalCount}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setMobileOpen((p) => !p)}
                  className="rounded-full bg-white/85 p-2 text-brand-black backdrop-blur-sm lg:hidden"
                  aria-label="Toggle mobile menu"
                >
                  {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Our World 4-Card Image-Background Grid Mega Menu */}
            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="mt-2 hidden rounded-3xl border border-brand-black/10 bg-white/95 p-6 shadow-2xl backdrop-blur-md lg:block"
                >
                  <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-taupe">
                    Explore Our World
                  </p>
                  <div className="grid grid-cols-4 gap-4">
                    {OUR_WORLD_SECTIONS.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/our-world/${item.slug}`}
                        onClick={() => setMegaOpen(false)}
                        className="group relative h-44 overflow-hidden rounded-2xl border border-brand-black/10 bg-brand-black"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-65"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-4 text-left">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-gold">
                            {item.eyebrow}
                          </span>
                          <h3 className="mt-0.5 font-serif text-lg font-bold text-brand-ivory">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 line-clamp-1 text-xs text-brand-ivory/80">
                            {item.subtitle}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Mobile Navigation Drawer */}
            {mobileOpen && (
              <div className="mt-2 rounded-3xl border border-brand-black/10 bg-white p-5 shadow-2xl lg:hidden">
                <div className="flex flex-col space-y-3 text-sm font-medium">
                  <Link href="/shop" onClick={() => setMobileOpen(false)}>
                    Shop
                  </Link>
                  <Link href="/our-story" onClick={() => setMobileOpen(false)}>
                    Our Story
                  </Link>
                  <div className="space-y-2 border-y border-brand-black/10 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-taupe">
                      Our World
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {OUR_WORLD_SECTIONS.map((item) => (
                        <Link
                          key={item.slug}
                          href={`/our-world/${item.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className="relative h-20 overflow-hidden rounded-xl bg-brand-black"
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-full w-full object-cover opacity-70"
                          />
                          <div className="absolute inset-0 bg-black/40" />
                          <span className="absolute bottom-2 left-2.5 text-xs font-semibold text-white">
                            {item.title}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                  <Link href="/help" onClick={() => setMobileOpen(false)}>
                    Help
                  </Link>
                  <Link href="/gift-cards" onClick={() => setMobileOpen(false)}>
                    Gift Cards
                  </Link>
                  <Link href="/blog" onClick={() => setMobileOpen(false)}>
                    Blog
                  </Link>
                  <Link href="/contact" onClick={() => setMobileOpen(false)}>
                    Contact
                  </Link>
                  <Link href="/track-order" onClick={() => setMobileOpen(false)}>
                    Track Order
                  </Link>
                </div>
              </div>
            )}
          </motion.header>
        )}
      </AnimatePresence>

      {/* Scrolled Floating Centered Dark Pill Header (NOVE Screenshot 2) */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-x-0 top-4 z-40 flex flex-col items-center px-4"
          >
            <div className="flex items-center gap-6 rounded-full border border-white/10 bg-brand-black/95 py-2 pl-5 pr-2 text-brand-ivory shadow-2xl backdrop-blur-md">
              <Link
                href="/"
                className="font-serif text-xs font-bold uppercase tracking-[0.24em] text-brand-gold"
              >
                Fashion Hubsession
              </Link>

              <button
                type="button"
                onClick={() => setPillMenuOpen((p) => !p)}
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-white/90 transition hover:bg-white/10"
              >
                <span>Menu</span>
                {pillMenuOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
              </button>

              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-brand-black transition hover:bg-brand-ivory"
                aria-label="Open bag"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Bag</span>
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-black px-1 text-[10px] font-bold text-white">
                  {totalCount}
                </span>
              </button>
            </div>

            {/* Expandable Pill Menu Drawer (Matches NOVE Screenshot 2) */}
            <AnimatePresence>
              {pillMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="mt-3 w-full max-w-md rounded-3xl border border-white/15 bg-brand-black/95 p-6 text-brand-ivory shadow-2xl backdrop-blur-xl"
                >
                  <div className="divide-y divide-white/10">
                    <div className="pb-4">
                      <Link
                        href="/shop"
                        onClick={() => setPillMenuOpen(false)}
                        className="block text-xl font-medium hover:text-brand-gold"
                      >
                        Shop
                      </Link>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {[
                          { label: "All Pieces", href: "/shop" },
                          { label: "Shoes", href: "/shop?productType=shoes" },
                          { label: "Purses", href: "/shop?productType=purses" },
                          { label: "Belts", href: "/shop?productType=belts" },
                        ].map((chip) => (
                          <Link
                            key={chip.label}
                            href={chip.href}
                            onClick={() => setPillMenuOpen(false)}
                            className="rounded-full bg-white/10 px-3.5 py-1 text-xs font-medium text-white/90 transition hover:bg-white/20"
                          >
                            {chip.label}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/our-story"
                      onClick={() => setPillMenuOpen(false)}
                      className="block py-3.5 text-xl font-medium hover:text-brand-gold"
                    >
                      Our story
                    </Link>

                    <div className="py-3.5">
                      <p className="text-xl font-medium">Our World</p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {OUR_WORLD_SECTIONS.map((item) => (
                          <Link
                            key={item.slug}
                            href={`/our-world/${item.slug}`}
                            onClick={() => setPillMenuOpen(false)}
                            className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/85 hover:bg-white/20"
                          >
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/help"
                      onClick={() => setPillMenuOpen(false)}
                      className="block py-3.5 text-xl font-medium hover:text-brand-gold"
                    >
                      Help
                    </Link>

                    <Link
                      href="/gift-cards"
                      onClick={() => setPillMenuOpen(false)}
                      className="block py-3.5 text-xl font-medium hover:text-brand-gold"
                    >
                      Gift Cards
                    </Link>

                    <Link
                      href="/blog"
                      onClick={() => setPillMenuOpen(false)}
                      className="block py-3.5 text-xl font-medium hover:text-brand-gold"
                    >
                      Journal / Blog
                    </Link>

                    <Link
                      href="/contact"
                      onClick={() => setPillMenuOpen(false)}
                      className="block pt-3.5 text-xl font-medium hover:text-brand-gold"
                    >
                      Contact
                    </Link>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                    <Link
                      href="/track-order"
                      onClick={() => setPillMenuOpen(false)}
                      className="text-white/75 hover:text-white"
                    >
                      Track Order
                    </Link>
                    <Link
                      href={user ? "/account" : "/login"}
                      onClick={() => setPillMenuOpen(false)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-1.5 hover:bg-white/10"
                    >
                      {user && (
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-gold text-[9px] font-bold text-brand-black">
                          {user.avatar?.url ? (
                            <img
                              src={user.avatar.url}
                              alt={user.firstName}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`
                          )}
                        </span>
                      )}
                      <span>{user ? `${user.firstName}'s Account` : "Sign In / Account"}</span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
