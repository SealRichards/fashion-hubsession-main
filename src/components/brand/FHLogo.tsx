import React from "react";
import { cn } from "@/lib/utils";

type FHLogoProps = {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
};

export function FHLogo({
  variant = "light",
  compact = false,
  className,
}: FHLogoProps) {
  const isDark = variant === "dark";

  return (
    <div className={cn("flex items-center gap-2.5 select-none", className)}>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-brand-gold/40 bg-white">
        <img
          src="/assets/main-logo-transparent.jpeg"
          alt="Fashion Hubsession Logo"
          className="h-full w-full object-contain"
        />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "font-serif text-sm font-bold tracking-[0.14em] uppercase",
              isDark ? "text-brand-ivory" : "text-brand-black",
            )}
          >
            Fashion <span className="text-brand-gold">Hubsession</span>
          </span>
          <span className="mt-1 text-[9px] font-medium tracking-[0.22em] text-brand-taupe uppercase">
            Style · Elegance · Confidence
          </span>
        </div>
      )}
    </div>
  );
}

