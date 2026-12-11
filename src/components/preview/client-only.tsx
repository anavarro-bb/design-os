"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const noop = () => () => {};

/**
 * Renders children only after hydration. The gallery mounts every demo at once,
 * and a few of them measure the viewport or the DOM, which cannot match what the
 * server rendered.
 */
export function ClientOnly({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  return <>{mounted ? children : fallback}</>;
}
