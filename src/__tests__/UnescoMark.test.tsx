import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import UnescoMark from "@/components/ui/UnescoMark";

describe("UnescoMark", () => {
  it("SVG elementini render etmeli", () => {
    const { container } = render(<UnescoMark />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("'World Heritage' aria-label'ını içermeli", () => {
    render(<UnescoMark />);
    const img = screen.getByRole("img", { name: "World Heritage" });
    expect(img).toBeInTheDocument();
  });

  it("className prop'unu kabul etmeli", () => {
    const { container } = render(<UnescoMark className="h-8 w-8 text-white" />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveClass("h-8", "w-8", "text-white");
  });

  it("className olmadan da çalışmalı", () => {
    const { container } = render(<UnescoMark />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("viewBox özniteliğine sahip olmalı", () => {
    const { container } = render(<UnescoMark />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("viewBox", "0 0 32 32");
  });
});
