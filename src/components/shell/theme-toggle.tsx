"use client";

import { IconMoon, IconSun } from "@tabler/icons-react";
import { useTheme } from "next-themes";
import { useEffect } from "react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/** "Display theme": light, dark, or follow the device. */
const THEME_OPTIONS = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "system", label: "System" },
] as const;

/** Icon visibility is CSS-driven off .shell-dark, so there is no mount-state hydration gap. */
export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  // "Press [D] to switch between light and dark."
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (target?.isContentEditable) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "d" || event.key === "D") {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [resolvedTheme, setTheme]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            aria-label="Display theme"
            title="Switches the editor and the preview together, and with it the palette your colour edits land in."
            className="grid size-7 place-items-center rounded-[var(--app-radius-md)] text-app-fg-subtle hover:bg-app-surface-hover hover:text-app-fg"
          >
            <IconSun size={16} stroke={1.75} className="dark:hidden" />
            <IconMoon size={16} stroke={1.75} className="hidden dark:block" />
          </button>
        }
      />
      <DropdownMenuContent align="end">
        <p className="px-1.5 py-1 text-app-fg-subtle">
          Switches the editor and the preview together, and with it the palette your colour edits
          land in.
        </p>
        {THEME_OPTIONS.map((option) => (
          <DropdownMenuItem
            key={option.id}
            aria-checked={theme === option.id}
            onClick={() => setTheme(option.id)}
          >
            {option.label}
            {option.id === "system" && (
              <span className="ml-auto text-app-fg-subtle">
                Follows each visitor&apos;s device setting
              </span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
