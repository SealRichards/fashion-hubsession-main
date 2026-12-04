import type { Metadata, Viewport } from "next";
import "../styles/globals.css";
import QueryProvider from "@/providers/QueryProvider";
import { Toaster } from "@/components/ui/sonner";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "Fashion Hubsession | Premium Handcrafted Bags, Shoes & Fashion Accessories",
    template: "%s | Fashion Hubsession",
  },
  description:
    "Shop Fashion Hubsession for elegant handcrafted bags, Aso-oke bags, leather and velvet handbags, stylish shoes, belts, wallets, purses and premium fashion accessories.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0B0B",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="font-sans antialiased">
      <body className="min-h-screen bg-brand-ivory text-brand-black antialiased">
        <QueryProvider>
          {children}
          <Toaster richColors position="bottom-right" />
        </QueryProvider>
      </body>
    </html>
  );
}

