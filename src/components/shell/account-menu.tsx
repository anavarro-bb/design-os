"use client";

import {
  IconBuildingStore, IconCreditCard, IconLogin, IconLogout, IconMoon, IconSun, IconUser,
} from "@tabler/icons-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useState } from "react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PLANS, useAccount } from "@/lib/account-store";
import { LoginDialog } from "./login-dialog";

const PLAN_LABEL: Record<string, string> = Object.fromEntries(
  PLANS.map((p) => [p.id, p.label]),
);

/** "Who you are signed in as, and your plan." */
export function AccountMenu() {
  const { resolvedTheme, setTheme } = useTheme();
  const { account, logout } = useAccount();
  const [loginOpen, setLoginOpen] = useState(false);
  const initials = account.signedIn
    ? account.name.slice(0, 2).toUpperCase() || "??"
    : "?";

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <button
              type="button"
              aria-label="Menu"
              className="ml-1 grid size-7 place-items-center rounded-full bg-app-surface-sunken text-app-ui-sm text-app-fg-muted hover:bg-app-surface-hover"
            >
              {initials || <IconUser size={16} stroke={1.75} />}
            </button>
          }
        />
        <DropdownMenuContent align="end" className="w-56">
          {/* A menu label is a group part: base-ui requires a Group ancestor. */}
          <DropdownMenuGroup>
            <DropdownMenuLabel>
              {account.signedIn ? (
                <>
                  <span className="block text-app-fg">{account.name}</span>
                  <span className="block text-app-fg-subtle">{PLAN_LABEL[account.plan]} plan</span>
                </>
              ) : (
                <span className="block text-app-fg-subtle">Log in first</span>
              )}
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          {account.signedIn ? (
            <>
              <DropdownMenuItem render={<Link href="/account" />}>
                <IconUser size={16} stroke={1.75} />
                Account
              </DropdownMenuItem>
              <DropdownMenuItem render={<Link href="/account/team" />}>
                <IconBuildingStore size={16} stroke={1.75} />
                Team settings
              </DropdownMenuItem>
              <DropdownMenuItem render={<Link href="/account/plans" />}>
                <IconCreditCard size={16} stroke={1.75} />
                See plans
              </DropdownMenuItem>
            </>
          ) : (
            <DropdownMenuItem onClick={() => setLoginOpen(true)}>
              <IconLogin size={16} stroke={1.75} />
              Log in
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
            {resolvedTheme === "dark" ? (
              <IconSun size={16} stroke={1.75} />
            ) : (
              <IconMoon size={16} stroke={1.75} />
            )}
            {resolvedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          </DropdownMenuItem>
          {account.signedIn && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onClick={logout}>
                <IconLogout size={16} stroke={1.75} />
                Sign out
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
    </>
  );
}
