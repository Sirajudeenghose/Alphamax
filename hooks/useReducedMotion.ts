"use client";

import { useCallback, useSyncExternalStore } from "react";

/** null on the server and during hydration, so the markup always matches. */
export function useReducedMotion() {
  const query = "(prefers-reduced-motion: reduce)";
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [query]
  );
  return useSyncExternalStore<boolean | null>(
    subscribe,
    () => window.matchMedia(query).matches,
    () => null
  );
}
