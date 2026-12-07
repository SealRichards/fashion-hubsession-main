import React from "react";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";

export default function PrivacyPolicyPage() {
  return (
    <StorefrontLayout>
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 space-y-6">
        <h1 className="font-serif text-4xl font-bold">Privacy Policy</h1>
        <div className="rounded-3xl border border-brand-black/10 bg-white p-8 space-y-4 text-sm leading-relaxed text-brand-black/80">
          <p>
            Fashion Hubsession respects your privacy. We collect only the contact, shipping, and order details necessary to craft and deliver your pieces.
          </p>
          <p>
            Card and bank payment details are handled directly by Paystack and are never stored on Fashion Hubsession servers.
          </p>
          <p>
            You may unsubscribe from VIP Circle newsletters at any time using the link in our emails or by contacting hello@fashionhubsession.com.
          </p>
        </div>
      </div>
    </StorefrontLayout>
  );
}

