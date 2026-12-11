"use client";

import { IconLock } from "@tabler/icons-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

/**
 * One labelled ProBlock on the canvas. Pro blocks still render, with an
 * upgrade overlay on top, the way the reference app presents them.
 */
export function BlockCanvas({
  name,
  pro,
  children,
}: {
  name: string;
  pro?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="flex items-center gap-1.5 px-1 font-[var(--app-weight-strong)] text-app-fg">
        {name}
        {pro && (
          <span className="flex items-center gap-1 font-[var(--app-weight-normal)] text-app-fg-subtle">
            <IconLock size={12} stroke={1.75} />
            (Upgrade to Pro)
          </span>
        )}
      </h2>

      <div className="relative overflow-hidden rounded-[var(--app-radius-popup)] bg-app-surface shadow-[var(--app-shadow-raised)]">
        <div className="preview" aria-hidden={pro || undefined}>
          {children}
        </div>

        {pro && (
          <div className="absolute inset-0 grid place-items-center bg-app-scrim/10">
            <div className="rounded-[var(--app-radius-lg)] bg-app-surface px-4 py-3 text-center shadow-[var(--app-shadow-overlay)]">
              <p className="text-app-fg">{name} is part of Pro.</p>
              <Button size="sm" className="mt-2" render={<Link href="/account/plans" />}>
                Upgrade
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
