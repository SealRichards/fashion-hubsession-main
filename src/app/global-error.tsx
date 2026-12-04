"use client";

import React from "react";
import { ErrorView } from "@/components/shared/ErrorView";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <ErrorView
          code="500"
          title="Application Error"
          description="Something unexpected happened. Click Try Again to reload Fashion Hubsession."
          onRetry={reset}
        />
      </body>
    </html>
  );
}

