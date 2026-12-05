"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronRight, Gift, Home, Menu, ShoppingBag, Store, User, X } from "lucide-react";
import { FHLogo } from "@/components/brand/FHLogo";
import { OUR_WORLD_SECTIONS } from "@/constants/editorial";
import { useCartStore } from "@/store/useCartStore";
import { useLoggedInUser } from "@/hooks";

export function NoveHeader() {
  const pathname = usePathname();
  const currentPath = pathname ?? "";
  const [megaOpen, setMegaOpen] = useState(false);
  const [pillMenuOpen, setPillMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileWorldOpen, setMobileWorldOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { items, openDrawer } = useCartStore();
  const { data: user } = useLoggedInUser();

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
    setPillMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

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
            className="fixed inset-x-0 top-0 z-40 hidden px-4 pt-4 sm:px-8 lg:px-10 xl:block"
            onMouseLeave={() => setMegaOpen(false)}
          >
            <div className="flex h-14 w-full items-center justify-between">
              {/* Left: Brand Logo + Inline Public Navigation */}
              <div className="flex items-center gap-8">
                <Link href="/" className="shrink-0">
                  <FHLogo />
                </Link>

                <nav className="hidden items-center gap-5 whitespace-nowrap text-[13px] font-medium text-brand-black/85 xl:flex">
                  <Link href="/shop" className="shrink-0 whitespace-nowrap transition-colors hover:text-brand-black">
                    Shop
                  </Link>
                  <Link href="/our-story" className="shrink-0 whitespace-nowrap transition-colors hover:text-brand-black">
                    Our Story
                  </Link>

                  <div className="relative shrink-0">
                    <button
                      type="button"
                      onMouseEnter={() => setMegaOpen(true)}
                      onClick={() => setMegaOpen((p) => !p)}
                      className="flex items-center gap-1 whitespace-nowrap py-2 transition-colors hover:text-brand-black"
                      aria-expanded={megaOpen}
                    >
                      <span>Our World</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${megaOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>

                  <Link href="/help" className="shrink-0 whitespace-nowrap transition-colors hover:text-brand-black">
                    Help
                  </Link>
                  <Link href="/gift-cards" className="shrink-0 whitespace-nowrap transition-colors hover:text-brand-black">
                    Gift Cards
                  </Link>
                  <Link href="/blog" className="shrink-0 whitespace-nowrap transition-colors hover:text-brand-black">
                    Blog
                  </Link>
                  <Link href="/contact" className="shrink-0 whitespace-nowrap transition-colors hover:text-brand-black">
                    Contact
                  </Link>
                </nav>
              </div>

              {/* Right: Track Order, Account & Black Bag Pill */}
              <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
                <Link
                  href="/track-order"
                  className="hidden whitespace-nowrap rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-medium text-brand-black backdrop-blur-sm transition hover:bg-white sm:inline-flex"
                >
                  Track Order
                </Link>

                <Link
                  href={user ? "/account" : "/login"}
                  className="hidden items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 text-xs font-medium text-brand-black backdrop-blur-sm transition hover:bg-white sm:inline-flex"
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
                  className="mt-2 hidden rounded-3xl border border-brand-black/10 bg-white/95 p-6 shadow-2xl backdrop-blur-md xl:block"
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
                        className="group relative h-52 overflow-hidden rounded-2xl border border-brand-black/10 bg-brand-black"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover object-top opacity-85 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-70"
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
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mobile Bottom App Tab Bar (< xl, matching sparkwebsite mobile UX) */}
      <nav
        aria-label="Mobile Navigation Tabs"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-brand-black/95 pb-[env(safe-area-inset-bottom)] text-white shadow-[0_-8px_30px_rgba(0,0,0,0.3)] backdrop-blur-xl xl:hidden"
      >
        <div className="grid h-16 grid-cols-4 items-center px-2">
          <Link
            href="/"
            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition-colors ${
              currentPath === "/" ? "text-brand-gold" : "text-white/70 hover:text-white"
            }`}
          >
            <Home className="h-5 w-5" />
            <span className="text-[11px] font-semibold">Home</span>
          </Link>
          <Link
            href="/shop"
            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition-colors ${
              currentPath.startsWith("/shop") ? "text-brand-gold" : "text-white/70 hover:text-white"
            }`}
          >
            <Store className="h-5 w-5" />
            <span className="text-[11px] font-semibold">Shop</span>
          </Link>
          <Link
            href="/gift-cards"
            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition-colors ${
              currentPath.startsWith("/gift-cards") ? "text-brand-gold" : "text-white/70 hover:text-white"
            }`}
          >
            <Gift className="h-5 w-5" />
            <span className="text-[11px] font-semibold">Gift Cards</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open full navigation menu"
            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition-colors ${
              mobileOpen ? "text-brand-gold" : "text-white/70 hover:text-white"
            }`}
          >
            <Menu className="h-5 w-5" />
            <span className="text-[11px] font-semibold">Menu</span>
          </button>
        </div>
      </nav>

      {/* Off-Canvas Mobile Slide-Over Drawer (< xl, matching sparkwebsite) */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 xl:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-brand-black text-brand-ivory shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <FHLogo variant="dark" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close mobile menu"
                  className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 space-y-2 overflow-y-auto px-6 py-6">
                {[
                  { label: "Shop", href: "/shop" },
                  { label: "Our Story", href: "/our-story" },
                  { label: "Help", href: "/help" },
                  { label: "Gift Cards", href: "/gift-cards" },
                  { label: "Blog", href: "/blog" },
                  { label: "Contact", href: "/contact" },
                  { label: "Track Order", href: "/track-order" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                      currentPath === link.href
                        ? "bg-brand-gold text-brand-black font-semibold"
                        : "text-white/90 hover:bg-white/10"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="h-4 w-4 opacity-70" />
                  </Link>
                ))}

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setMobileWorldOpen((p) => !p)}
                    className="flex w-full items-center justify-between rounded-2xl bg-white/5 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold"
                  >
                    <span>Explore Our World</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${mobileWorldOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {mobileWorldOpen && (
                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      {OUR_WORLD_SECTIONS.map((item) => (
                        <Link
                          key={item.slug}
                          href={`/our-world/${item.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className="relative h-24 overflow-hidden rounded-2xl border border-white/10 bg-black"
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-full w-full object-cover object-top opacity-75"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                          <span className="absolute bottom-2 left-2.5 text-xs font-semibold text-white">
                            {item.title}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="border-t border-white/10 p-5 flex items-center gap-3">
                <Link
                  href={user ? "/account" : "/login"}
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full border border-white/20 py-2.5 text-center text-xs font-semibold text-white hover:bg-white/10"
                >
                  {user ? `${user.firstName}'s Account` : "Sign In"}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openDrawer();
                  }}
                  className="flex-1 rounded-full bg-brand-gold py-2.5 text-center text-xs font-bold text-brand-black"
                >
                  Bag ({totalCount})
                </button>
              </div>
            </motion.aside>
          </div>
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
            className="fixed inset-x-0 top-4 z-40 hidden flex-col items-center px-4 xl:flex"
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
