"use client";

import { useEffect, useSyncExternalStore } from "react";
import "./globals.css";

const noop = () => () => {};

/** The last boundary. (app)/error.tsx catches a page's crash, but a segment's
 *  error boundary never catches what its own layout threw — and the whole
 *  shell renders from the (app) layout. Before this file existed, one client
 *  component throwing there (cmdk reading a store with no Command ancestor,
 *  which is what broke Cmd-K) tore down the tree into a blank tab with
 *  nothing to read and nothing to press.
 *
 *  This replaces the root layout, so it brings its own <html> and <body> and
 *  cannot use ThemeProvider. An inline <script> is no use either: when the
 *  crash is client-side nothing server-renders this, and React does not
 *  execute a script it inserts itself. So the stored theme is read once
 *  mounted, through the same hydration gate ClientOnly uses — a dark user
 *  sees one light frame, rather than a light error screen forever. */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  let dark = false;
  if (mounted) {
    try {
      dark = localStorage.getItem("theme") === "dark";
    } catch {
      dark = false;
    }
  }

  return (
    <html lang="en" className={dark ? "shell-dark" : "shell-light"} suppressHydrationWarning>
      <body>
        <div className="shell grid min-h-dvh place-items-center bg-app-canvas p-6">
          <div className="max-w-sm text-center">
            <p className="text-app-ui-lg leading-app-ui-lg font-[var(--app-weight-strong)] text-app-fg">
              Something went wrong
            </p>
            <p className="mt-2 text-app-fg-muted">
              The page stopped with an unexpected error. Try again, and if it happens again,
              reload.
            </p>
            <div className="mt-5 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={reset}
                className="rounded-[var(--app-radius-md)] bg-app-accent px-3 py-1.5 text-app-accent-contrast"
              >
                Try again
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="rounded-[var(--app-radius-md)] border border-app-line px-3 py-1.5 text-app-fg"
              >
                Reload
              </button>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
