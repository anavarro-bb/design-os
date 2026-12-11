"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";
import type { ReactNode } from "react";

/** Maps next-themes onto the reference app's .shell-light / .shell-dark scopes. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      value={{ light: "shell-light", dark: "shell-dark" }}
      disableTransitionOnChange
    >
      {children}
    </NextThemeProvider>
  );
}
