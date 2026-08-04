"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { InterestingFact } from "@/lib/types";
import type { Dictionary } from "@/lib/i18n";

export default function FactsAccordion({
  facts,
  dict,
}: {
  facts: InterestingFact[];
  dict: Dictionary;
}) {
  // The first panel starts open so the section never reads as an empty list.
  const [open, setOpen] = useState<number | null>(0);

  if (facts.length === 0) return null;

  return (
    <section aria-label={dict.detail.factsLabel} className="space-y-3">
      <h3 className="font-display text-lg font-semibold">{dict.detail.facts}</h3>

      <div className="divide-y divide-[var(--glass-border)] overflow-hidden rounded-[var(--radius-card)] glass">
        {facts.map((fact, index) => {
          const expanded = open === index;
          const panelId = `fact-panel-${index}`;
          const buttonId = `fact-button-${index}`;

          return (
            <div key={fact.question}>
              <h4>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpen(expanded ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[var(--hover-surface)]"
                >
                  <span className="text-sm font-medium text-ink">{fact.question}</span>
                  <motion.span
                    animate={{ rotate: expanded ? 45 : 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="shrink-0 text-muted"
                    aria-hidden
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </motion.span>
                </button>
              </h4>

              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted">
                      {fact.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
