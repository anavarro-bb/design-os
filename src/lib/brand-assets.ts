"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

export type AssetKind = "logo" | "mark" | "favicon";

export type BrandAsset = {
  kind: AssetKind;
  /** The file installed into public/, e.g. logo.svg. */
  file: string;
  /** "Only a logo or a mark has a dark file." */
  darkFile: string;
  /** Rendered height in px; a favicon's size is fixed by the browser. */
  height: number | null;
};

export type Brand = {
  /** "What the exported registry publishes under." */
  registryName: string;
  keywords: string[];
  assets: BrandAsset[];
};

export const DEFAULT_BRAND: Brand = {
  registryName: "@acme/ui",
  keywords: ["design system", "shadcn", "tailwind"],
  assets: [
    { kind: "logo", file: "logo.svg", darkFile: "logo-dark.svg", height: 32 },
    { kind: "mark", file: "logo-mark.svg", darkFile: "", height: 32 },
    { kind: "favicon", file: "favicon.ico", darkFile: "", height: null },
  ],
};

/** The reference's rules for what each kind of asset may carry. */
export function validateAsset(asset: BrandAsset, field: "darkFile" | "height"): string | null {
  if (field === "darkFile" && asset.darkFile && asset.kind === "favicon")
    return "Only a logo or a mark has a dark file.";
  if (field === "height") {
    if (asset.kind === "favicon" && asset.height !== null)
      return "Only a logo or a mark has a height and a dark fallback.";
    if (asset.height !== null && !asset.file.trim())
      return "There is no logo or mark file to set a height for.";
  }
  return null;
}

export function validateRegistryName(name: string): string | null {
  const trimmed = name.trim();
  if (!trimmed) return "Name cannot be empty.";
  if (!trimmed.startsWith("@")) return "Registry names must start with @ (e.g., @v0, @acme)";
  return null;
}

const KEY = "manager:brand";
const listeners = new Set<() => void>();
let snapshot: Brand = DEFAULT_BRAND;
let raw: string | null = null;
let hydrated = false;

function read(): Brand {
  if (typeof window === "undefined" || !hydrated) return DEFAULT_BRAND;
  const next = window.localStorage.getItem(KEY);
  if (next !== raw) {
    raw = next;
    try {
      snapshot = next ? { ...DEFAULT_BRAND, ...(JSON.parse(next) as Partial<Brand>) } : DEFAULT_BRAND;
    } catch {
      snapshot = DEFAULT_BRAND;
    }
  }
  return snapshot;
}

function write(next: Brand) {
  window.localStorage.setItem(KEY, JSON.stringify(next));
  raw = window.localStorage.getItem(KEY);
  snapshot = next;
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};

export function useBrand() {
  const brand = useSyncExternalStore(subscribe, read, () => DEFAULT_BRAND);

  useEffect(() => {
    if (hydrated) return;
    hydrated = true;
    raw = null;
    read();
    listeners.forEach((listener) => listener());
  }, []);

  const setAsset = useCallback((kind: AssetKind, patch: Partial<BrandAsset>) => {
    const current = read();
    write({
      ...current,
      assets: current.assets.map((asset) =>
        asset.kind === kind ? { ...asset, ...patch } : asset,
      ),
    });
  }, []);

  const setRegistryName = useCallback((registryName: string) => {
    write({ ...read(), registryName });
  }, []);

  const setKeywords = useCallback((keywords: string[]) => {
    write({ ...read(), keywords });
  }, []);

  return { brand, setAsset, setRegistryName, setKeywords };
}

export const ASSET_LABEL: Record<AssetKind, string> = {
  logo: "Lockup",
  mark: "Logo mark",
  favicon: "Favicon",
};
