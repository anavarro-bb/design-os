"use client";

import { IconAlertTriangle } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle,
} from "@/components/ui/empty";

/** Route error boundary for the (app) group: whatever crashed while
 *  rendering a page here (not inside an event handler — React doesn't
 *  route those through this boundary) lands here instead of a blank tab. */
export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
  }, [error]);

  // Next.js strips the real message from a Server Component error before it
  // reaches this boundary, leaving only `digest` — so a digest genuinely
  // means the failure happened server-side, not in this tab.
  const title = error.digest ? "A server error occurred." : "Something went wrong.";
  const description = error.digest ? "Reload to try again." : "Try again.";

  return (
    <div className="grid h-full place-items-center p-6">
      <Empty className="border-app-line">
        <EmptyHeader>
          <EmptyMedia variant="icon" className="bg-app-surface text-app-fg">
            <IconAlertTriangle size={20} stroke={1.75} />
          </EmptyMedia>
          <EmptyTitle className="text-app-fg">{title}</EmptyTitle>
          <EmptyDescription className="text-app-fg-muted">{description}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex items-center gap-2">
            <Button onClick={reset}>Try again</Button>
            <Button variant="outline" onClick={() => window.location.reload()}>
              Reload
            </Button>
            <Button variant="outline" onClick={() => router.back()}>
              Go back
            </Button>
          </div>
          <p className="text-app-fg-subtle">Reload to try again, or go back.</p>
        </EmptyContent>
      </Empty>
    </div>
  );
}
