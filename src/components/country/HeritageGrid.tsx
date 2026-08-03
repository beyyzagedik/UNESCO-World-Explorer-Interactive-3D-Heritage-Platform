"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup } from "framer-motion";
import type { HeritageCategory, HeritageSite } from "@/lib/types";
import HeritageCard from "./HeritageCard";
import SiteDetail from "@/components/site/SiteDetail";

type Filter = "All" | HeritageCategory;

export default function HeritageGrid({ sites }: { sites: HeritageSite[] }) {
  const [active, setActive] = useState<HeritageSite | null>(null);
  const [filter, setFilter] = useState<Filter>("All");

  const available = useMemo(() => {
    const present = new Set(sites.map((s) => s.category));
    return (["All", "Cultural", "Natural", "Mixed"] as Filter[]).filter(
      (f) => f === "All" || present.has(f),
    );
  }, [sites]);

  const visible = useMemo(
    () => (filter === "All" ? sites : sites.filter((s) => s.category === filter)),
    [filter, sites],
  );

  return (
    <>
      {available.length > 2 && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {available.map((option) => {
            const selected = filter === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(option)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  selected
                    ? "bg-ink text-void"
                    : "glass text-muted hover:bg-white/10 hover:text-ink"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      )}

      <LayoutGroup>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((site, index) => (
            <HeritageCard
              key={site.id}
              site={site}
              index={index}
              onSelect={setActive}
              isExpanded={active?.id === site.id}
            />
          ))}
        </ul>

        <AnimatePresence>
          {active && <SiteDetail site={active} onClose={() => setActive(null)} />}
        </AnimatePresence>
      </LayoutGroup>
    </>
  );
}
