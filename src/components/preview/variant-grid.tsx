import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

/** Reference layout for a component page: titled sections stacked down the canvas. */
export function VariantGrid({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-8">{children}</div>;
}

/** A titled section with a single row of controls, boxed in its own card.
 *  Used by demos with no second (size) axis. */
export function VariantRow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-muted-foreground text-xs font-medium">{title}</h2>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </section>
  );
}

/** Reference layout for a variants × sizes matrix: a muted heading OUTSIDE and
 *  above a full-width card; the card holds one MatrixRow per size. */
export function VariantSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-muted-foreground text-xs font-medium">{title}</h2>
      <Card className="[--card-spacing:--spacing(6)]">
        <CardContent className="flex flex-col gap-[18px]">{children}</CardContent>
      </Card>
    </section>
  );
}

/** One row of a matrix: every variant of one size, left-aligned, tightly spaced. */
export function MatrixRow({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-2.5">{children}</div>;
}
