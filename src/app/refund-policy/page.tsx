import React from "react";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";

export default function RefundPolicyPage() {
  return (
    <StorefrontLayout>
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 space-y-6">
        <h1 className="font-serif text-4xl font-bold">Refund &amp; Exchange Policy</h1>
        <div className="rounded-3xl border border-brand-black/10 bg-white p-8 space-y-4 text-sm leading-relaxed text-brand-black/80">
          <p>
            Unused items in original condition with tags and Fashion Hubsession dust bags intact may be exchanged within 7 days of delivery.
          </p>
          <p>
            Custom or bespoke Aso-oke orders and Gift Cards are non-refundable unless an item arrives damaged in transit.
          </p>
          <p>
            To initiate an exchange, contact us at hello@fashionhubsession.com or WhatsApp 08021175935 with your Order ID.
          </p>
        </div>
      </div>
    </StorefrontLayout>
  );
}

