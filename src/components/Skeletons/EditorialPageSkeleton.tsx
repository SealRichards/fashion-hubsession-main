import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export function EditorialPageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-12 w-2/3 rounded-xl" />
        <Skeleton className="h-4 w-1/2" />
      </div>
      <Skeleton className="h-72 w-full rounded-3xl sm:h-96" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div key={n} className="space-y-3 rounded-3xl border border-brand-black/10 bg-white p-5">
            <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-6 w-4/5" />
            <Skeleton className="h-4 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

