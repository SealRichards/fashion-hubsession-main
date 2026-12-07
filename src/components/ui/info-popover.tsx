"use client";

import React, { useEffect, useRef, useState } from "react";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

type InfoPopoverProps = {
  content: string;
  title?: string;
  className?: string;
  align?: "left" | "right";
  variant?: "dark" | "light";
};

export function InfoPopover({
  content,
  title,
  className,
  align = "right",
  variant = "dark",
}: InfoPopoverProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className={cn("relative inline-flex items-center", className)}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        aria-label={title ? `Info: ${title}` : "More information"}
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        className={cn(
          "inline-flex h-4 w-4 items-center justify-center rounded-full border transition-colors focus:outline-none focus:ring-2 focus:ring-brand-gold/50",
          variant === "dark"
            ? "border-white/25 text-white/60 hover:border-brand-gold hover:text-brand-gold"
            : "border-brand-black/20 text-brand-taupe hover:border-brand-gold hover:text-brand-black",
        )}
      >
        <Info className="h-2.5 w-2.5" />
      </button>

      {open ? (
        <div
          role="dialog"
          className={cn(
            "absolute top-full z-50 mt-2 w-60 rounded-xl border p-3 text-left text-xs leading-relaxed shadow-xl",
            variant === "dark"
              ? "border-brand-gold/30 bg-[#1A1816] text-brand-ivory"
              : "border-brand-black/10 bg-white text-brand-black",
            align === "right" ? "right-0" : "left-0",
          )}
        >
          {title ? (
            <p
              className={cn(
                "mb-1 font-semibold",
                variant === "dark" ? "text-brand-gold" : "text-brand-black",
              )}
            >
              {title}
            </p>
          ) : null}
          <p
            className={
              variant === "dark" ? "text-white/75" : "text-brand-black/70"
            }
          >
            {content}
          </p>
        </div>
      ) : null}
    </div>
  );
}

