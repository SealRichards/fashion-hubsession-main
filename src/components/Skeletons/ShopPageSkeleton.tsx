import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export function ShopPageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <Skeleton className="h-3 w-36" />
        <Skeleton className="h-10 w-72 rounded-xl" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>

      {/* Filter bar skeleton */}
      <div className="flex flex-col gap-3 rounded-2xl border border-brand-black/10 bg-white p-4 sm:flex-row sm:items-center">
        <Skeleton className="h-10 flex-1 rounded-xl" />
        <Skeleton className="h-10 w-full rounded-xl sm:w-48" />
        <Skeleton className="h-10 w-full rounded-xl sm:w-40" />
        <Skeleton className="h-10 w-full rounded-xl sm:w-44" />
      </div>

      {/* Product cards grid skeleton */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <div
            key={n}
            className="flex flex-col overflow-hidden rounded-3xl border border-brand-black/10 bg-white"
          >
            <Skeleton className="aspect-[4/5] w-full rounded-none" />
            <div className="space-y-3 p-5">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-5 w-4/5" />
              <div className="flex gap-1.5 pt-1">
                <Skeleton className="h-5 w-28 rounded-full" />
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>
              <div className="flex items-center justify-between pt-2">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-9 w-20 rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

