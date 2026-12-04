import React from "react";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";

export default function TermsPage() {
  return (
    <StorefrontLayout>
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 space-y-6">
        <h1 className="font-serif text-4xl font-bold">Terms &amp; Conditions</h1>
        <div className="rounded-3xl border border-brand-black/10 bg-white p-8 space-y-4 text-sm leading-relaxed text-brand-black/80">
          <p>
            Welcome to Fashion Hubsession. By accessing or purchasing from our storefront, you agree to these Terms &amp; Conditions.
          </p>
          <p>
            All handcrafted Aso-oke, leather, and velvet pieces are produced in small batches. Subtle artisanal variations in weave and finish celebrate the authenticity of each piece.
          </p>
          <p>
            Prices are listed in Nigerian Naira (NGN) unless otherwise stated. Online payments are processed securely via Paystack, and WhatsApp orders are confirmed through our official concierge (+2348021175935).
          </p>
        </div>
      </div>
    </StorefrontLayout>
  );
}

