"use client";

import { LazyMotion, domAnimation } from "framer-motion";

/**
 * Wraps the application with LazyMotion so that framer-motion's animation
 * engine is loaded as a separate chunk rather than bundled into every page's
 * initial JS.
 *
 * Note: `strict` mode is intentionally omitted because several components use
 * `LayoutGroup` / `layoutId` which require the full `motion` component. The
 * `LazyMotion` wrapper still enables code-splitting for the core animation
 * features so the initial bundle stays smaller.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      {children}
    </LazyMotion>
  );
}
