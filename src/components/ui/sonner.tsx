"use client";

import { Toaster as Sonner } from "sonner";

export type ToasterProps = React.ComponentProps<typeof Sonner>;

export function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-brand-black group-[.toaster]:text-brand-ivory group-[.toaster]:border-brand-gold/40 group-[.toaster]:shadow-xl",
        },
      }}
      {...props}
    />
  );
}

