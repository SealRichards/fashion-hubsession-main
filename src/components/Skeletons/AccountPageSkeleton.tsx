import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export function AccountPageSkeleton() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Skeleton className="h-16 w-16 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-8 w-52 rounded-lg" />
            <Skeleton className="h-4 w-44" />
          </div>
        </div>
        <Skeleton className="h-10 w-28 rounded-full" />
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-brand-black/10 bg-[#1A1816] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <Skeleton key={n} className="h-8 w-24 rounded-full bg-white/10" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-3">
              <Skeleton className="h-3 w-24 bg-white/15" />
              <Skeleton className="h-9 w-28 bg-white/15" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

