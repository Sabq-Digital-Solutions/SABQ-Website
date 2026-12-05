import { render, screen } from "@testing-library/react";
import { createElement } from "react";
import { describe, expect, it } from "vitest";

import { PageHero } from "@/shared/components/page-hero";

describe("PageHero", () => {
  it("renders a semantic page heading and its description", () => {
    render(
      createElement(PageHero, {
        eyebrow: "About",
        title: "About SABQ",
        lead: "Digital products for growing teams.",
      }),
    );

    expect(screen.getByRole("heading", { level: 1, name: "About SABQ" })).toBeInTheDocument();
    expect(screen.getByText("Digital products for growing teams.")).toBeInTheDocument();
  });
});
