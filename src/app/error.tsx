"use client";

import React from "react";
import { ErrorView } from "@/components/shared/ErrorView";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorView
      code="500"
      title="Something Went Wrong"
      description="We encountered an unexpected issue loading this page. Please try again."
      onRetry={reset}
    />
  );
}

