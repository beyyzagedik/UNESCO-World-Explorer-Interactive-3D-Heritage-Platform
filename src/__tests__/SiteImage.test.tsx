import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import SiteImage from "@/components/ui/SiteImage";

// next/image mock — basit bir <img> olarak render eder
vi.mock("next/image", () => ({
  __esModule: true,
  default: (props: Record<string, unknown>) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    const { fill, priority, quality, ...rest } = props;
    return <img {...rest} data-testid="next-image" />;
  },
}));

describe("SiteImage", () => {
  it("src verildiğinde bir resim render etmeli", () => {
    render(<SiteImage src="/test-image.webp" alt="Test" fill sizes="100vw" />);
    const img = screen.getByTestId("next-image");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/test-image.webp");
  });

  it("alt metnini doğru şekilde iletmeli", () => {
    render(<SiteImage src="/test.webp" alt="Hagia Sophia" fill sizes="100vw" />);
    const img = screen.getByTestId("next-image");
    expect(img).toHaveAttribute("alt", "Hagia Sophia");
  });

  it("src undefined olduğunda fallback gradient göstermeli", () => {
    render(<SiteImage src={undefined} alt="Fallback" fill sizes="100vw" />);
    const fallback = screen.getByRole("img", { name: "Fallback" });
    expect(fallback).toBeInTheDocument();
    expect(fallback.tagName.toLowerCase()).not.toBe("img");
  });

  it("src boş string olduğunda fallback göstermeli", () => {
    render(<SiteImage src="" alt="Empty" fill sizes="100vw" />);
    const fallback = screen.getByRole("img", { name: "Empty" });
    expect(fallback).toBeInTheDocument();
  });

  it("resim yükleme hatası olduğunda fallback'e geçmeli", () => {
    render(<SiteImage src="/broken.webp" alt="Broken image" fill sizes="100vw" />);

    const img = screen.getByTestId("next-image");
    // onError event'ini tetikle
    fireEvent.error(img);

    // Artık fallback div gösterilmeli
    const fallback = screen.getByRole("img", { name: "Broken image" });
    expect(fallback).toBeInTheDocument();
  });
});
