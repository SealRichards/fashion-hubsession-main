import React from "react";
import { ErrorView } from "@/components/shared/ErrorView";

export default function NotFoundPage() {
  return (
    <ErrorView
      code="404"
      title="Piece Not Found"
      description="The collection or page you are looking for could not be found."
    />
  );
}

