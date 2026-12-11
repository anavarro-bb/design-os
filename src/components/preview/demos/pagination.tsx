"use client";

import { useState } from "react";
import {
  Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink,
  PaginationNext, PaginationPrevious,
} from "@/components/ui/pagination";
import { VariantGrid, VariantRow } from "../variant-grid";

/** Each block clamps to the pages it actually renders, so every arrow and every
 *  number moves the active link instead of pointing at nothing. */
function usePage(initial: number, last: number) {
  const [page, setPage] = useState(initial);
  const clamp = (next: number) => setPage(Math.min(last, Math.max(1, next)));
  const go = (next: number) => (event: React.MouseEvent) => {
    event.preventDefault();
    clamp(next);
  };
  return { page, go, step: (delta: number) => go(page + delta) };
}

export default function PaginationDemo() {
  const main = usePage(2, 3);
  const compact = usePage(1, 2);
  const inline = usePage(2, 6);

  return (
    <VariantGrid>
      <VariantRow title="Default">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" onClick={main.step(-1)} />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive={main.page === 1} onClick={main.go(1)}>
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive={main.page === 2} onClick={main.go(2)}>
                2
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive={main.page === 3} onClick={main.go(3)}>
                3
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" onClick={main.step(1)} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </VariantRow>
      <VariantRow title="Compact">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" onClick={compact.step(-1)} />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive={compact.page === 1} onClick={compact.go(1)}>
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive={compact.page === 2} onClick={compact.go(2)}>
                2
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" onClick={compact.step(1)} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex w-full max-w-md items-center justify-between rounded-lg border px-3 py-2">
          <span className="text-xs text-muted-foreground">
            24 components · page {inline.page} of 6
          </span>
          <Pagination className="mx-0 w-auto justify-end">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  text=""
                  aria-label="Previous page"
                  onClick={inline.step(-1)}
                />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext
                  href="#"
                  text=""
                  aria-label="Next page"
                  onClick={inline.step(1)}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
