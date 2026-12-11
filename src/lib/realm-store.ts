"use client";

/**
 * Module state shared with the preview iframe. The frame is same-origin but
 * loads its own copy of this bundle, so a plain module variable would leave
 * the chrome and the preview holding two unrelated stores — a matrix cell
 * clicked inside the frame would never reach the inspector. Both keep their
 * state on the top window, the one realm they share.
 */
type Shared<T> = { value: T; listeners: Set<() => void> };

type Host = Window & { __managerStores?: Record<string, Shared<unknown>> };

/** The top window when it is readable; a cross-origin embed keeps its own. */
function host(): Host {
  try {
    const top = window.top as Host | null;
    if (top?.document) return top;
  } catch {
    // Cross-origin embed: the store stays local to this realm.
  }
  return window as Host;
}

export function realmStore<T>(key: string, initial: T) {
  const shared = (): Shared<T> => {
    const stores = (host().__managerStores ??= {});
    stores[key] ??= { value: initial, listeners: new Set() };
    return stores[key] as Shared<T>;
  };

  return {
    get: () => shared().value,
    set: (value: T) => {
      const store = shared();
      store.value = value;
      store.listeners.forEach((listener) => listener());
    },
    subscribe: (listener: () => void) => {
      const store = shared();
      store.listeners.add(listener);
      return () => store.listeners.delete(listener);
    },
  };
}
