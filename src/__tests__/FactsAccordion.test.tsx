import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FactsAccordion from "@/components/site/FactsAccordion";
import type { InterestingFact } from "@/lib/types";

// framer-motion mock — animasyonları atlayıp direkt render edelim
vi.mock("framer-motion", () => ({
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  motion: {
    span: ({
      children,
      ...rest
    }: React.PropsWithChildren<Record<string, unknown>>) => {
      const { animate, transition, ...domProps } = rest;
      return <span {...domProps}>{children}</span>;
    },
    div: ({
      children,
      ...rest
    }: React.PropsWithChildren<Record<string, unknown>>) => {
      const { initial, animate, exit, transition, ...domProps } = rest;
      return <div {...domProps}>{children}</div>;
    },
  },
}));

const mockFacts: InterestingFact[] = [
  {
    question: "Neden UNESCO listesine eklendi?",
    answer: "Olağanüstü kültürel değeri nedeniyle.",
  },
  {
    question: "Tarihsel önemi nedir?",
    answer: "Binlerce yıllık tarih barındırır.",
  },
  {
    question: "Ziyaretçiler ne bilmeli?",
    answer: "Giriş ücreti yoktur.",
  },
];

describe("FactsAccordion", () => {
  it("boş facts dizisi verildiğinde hiçbir şey render etmemeli", () => {
    const { container } = render(<FactsAccordion facts={[]} />);
    expect(container.innerHTML).toBe("");
  });

  it("başlık 'Good to know' olarak gösterilmeli", () => {
    render(<FactsAccordion facts={mockFacts} />);
    expect(screen.getByText("Good to know")).toBeInTheDocument();
  });

  it("tüm soruları göstermeli", () => {
    render(<FactsAccordion facts={mockFacts} />);
    for (const fact of mockFacts) {
      expect(screen.getByText(fact.question)).toBeInTheDocument();
    }
  });

  it("ilk panel başlangıçta açık olmalı", () => {
    render(<FactsAccordion facts={mockFacts} />);
    // İlk cevap görünür olmalı
    expect(screen.getByText(mockFacts[0].answer)).toBeInTheDocument();
    // İlk buton aria-expanded=true olmalı
    const firstButton = screen.getByText(mockFacts[0].question).closest("button");
    expect(firstButton).toHaveAttribute("aria-expanded", "true");
  });

  it("diğer paneller başlangıçta kapalı olmalı", () => {
    render(<FactsAccordion facts={mockFacts} />);
    const secondButton = screen.getByText(mockFacts[1].question).closest("button");
    expect(secondButton).toHaveAttribute("aria-expanded", "false");
  });

  it("bir soruya tıklayınca panel açılmalı", async () => {
    const user = userEvent.setup();
    render(<FactsAccordion facts={mockFacts} />);

    const secondButton = screen.getByText(mockFacts[1].question).closest("button")!;
    await user.click(secondButton);

    expect(secondButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(mockFacts[1].answer)).toBeInTheDocument();
  });

  it("açık panele tekrar tıklayınca kapanmalı", async () => {
    const user = userEvent.setup();
    render(<FactsAccordion facts={mockFacts} />);

    const firstButton = screen.getByText(mockFacts[0].question).closest("button")!;

    // İlk panel zaten açık, tıklayıp kapatalım
    await user.click(firstButton);
    expect(firstButton).toHaveAttribute("aria-expanded", "false");
  });

  it("her butonda aria-controls özniteliği olmalı", () => {
    render(<FactsAccordion facts={mockFacts} />);
    for (let i = 0; i < mockFacts.length; i++) {
      const button = screen.getByText(mockFacts[i].question).closest("button");
      expect(button).toHaveAttribute("aria-controls", `fact-panel-${i}`);
    }
  });

  it("tek fact verildiğinde de çalışmalı", () => {
    render(<FactsAccordion facts={[mockFacts[0]]} />);
    expect(screen.getByText(mockFacts[0].question)).toBeInTheDocument();
    expect(screen.getByText(mockFacts[0].answer)).toBeInTheDocument();
  });
});
