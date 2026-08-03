"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * `false` while server rendering and during the first hydration pass, `true`
 * afterwards. Use it to gate anything that touches `document`, such as a portal
 * target, without a setState-in-effect round trip.
 */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
