import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import GlobeFallback from "@/components/globe/GlobeFallback";

describe("GlobeFallback", () => {
  it("render edilmeli", () => {
    const { container } = render(<GlobeFallback />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it("aria-hidden olarak işaretlenmeli", () => {
    const { container } = render(<GlobeFallback />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveAttribute("aria-hidden");
  });

  it("globe benzeri bir yuvarlak eleman içermeli", () => {
    const { container } = render(<GlobeFallback />);
    const circle = container.querySelector(".rounded-full");
    expect(circle).toBeInTheDocument();
  });

  it("animasyonlu pulse efekti içermeli", () => {
    const { container } = render(<GlobeFallback />);
    const pulse = container.querySelector(".animate-pulse");
    expect(pulse).toBeInTheDocument();
  });
});
