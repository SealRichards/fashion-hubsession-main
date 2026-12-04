"use client";

import React, { type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { NoveHeader } from "@/components/layout/NoveHeader";
import { NoveFooter } from "@/components/layout/NoveFooter";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { NewsletterPopup } from "@/components/common/NewsletterPopup";

export function StorefrontLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <div className="flex min-h-screen flex-col bg-brand-ivory text-brand-black">
      <NoveHeader />
      <CartDrawer />
      <NewsletterPopup />
      <main className={`flex-1 ${isHome ? "" : "pt-20"}`}>{children}</main>
      <NoveFooter />
    </div>
  );
}
