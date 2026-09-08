import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import NotFound from "@/app/not-found";

// next/link mock
vi.mock("next/link", () => ({
  __esModule: true,
  default: ({
    href,
    children,
    className,
  }: {
    href: string;
    children: React.ReactNode;
    className?: string;
  }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

describe("NotFound sayfası", () => {
  it("render edilmeli", () => {
    const { container } = render(<NotFound />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it("'Off the map' üst başlığını göstermeli", () => {
    render(<NotFound />);
    expect(screen.getByText("Off the map")).toBeInTheDocument();
  });

  it("'Nothing inscribed here' ana başlığını göstermeli", () => {
    render(<NotFound />);
    expect(screen.getByText("Nothing inscribed here")).toBeInTheDocument();
  });

  it("açıklama metnini göstermeli", () => {
    render(<NotFound />);
    expect(
      screen.getByText(/This page does not exist/),
    ).toBeInTheDocument();
  });

  it("ana sayfaya yönlendiren bir link içermeli", () => {
    render(<NotFound />);
    const link = screen.getByRole("link", { name: /Back to the globe/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/");
  });

  it("main elementi id='main' olmalı", () => {
    const { container } = render(<NotFound />);
    const main = container.querySelector("main");
    expect(main).toHaveAttribute("id", "main");
  });
});
