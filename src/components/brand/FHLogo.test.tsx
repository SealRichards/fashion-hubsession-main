import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { FHLogo } from "./FHLogo";

describe("FHLogo", () => {
  it("renders Fashion Hubsession brand name and tagline", () => {
    render(<FHLogo />);
    expect(screen.getByText(/Fashion/i)).toBeInTheDocument();
    expect(screen.getByText(/Hubsession/i)).toBeInTheDocument();
    expect(screen.getByText(/Style · Elegance · Confidence/i)).toBeInTheDocument();
  });
});

