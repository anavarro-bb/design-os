"use client";

import { IconBrandGithub, IconBrandGoogle } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { LOGIN_PROVIDERS, useAccount, type LoginProvider } from "@/lib/account-store";

const PROVIDER_ICON: Record<LoginProvider, typeof IconBrandGithub> = {
  github: IconBrandGithub,
  google: IconBrandGoogle,
};

/** "Who you are signed in as, and your plan." The dialog the account menu opens.
 *  Inert: a provider button only ever sets the local signed-in flag. */
export function LoginDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { account, login } = useAccount();
  const [loaded, setLoaded] = useState(false);
  const [verifying, setVerifying] = useState<LoginProvider | null>(null);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, [open]);

  const signIn = (provider: LoginProvider) => {
    if (provider === "google") {
      setVerifying(provider);
      // shortcut: flavor-only delay, no real OAuth round trip exists to wait on.
      window.setTimeout(() => {
        login(provider);
        onOpenChange(false);
        setVerifying(null);
      }, 500);
      return;
    }
    login(provider);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Log in</DialogTitle>
          <DialogDescription>Who you are signed in as, and your plan.</DialogDescription>
        </DialogHeader>

        {!loaded ? (
          <p className="text-app-fg-subtle">Loading the ways to log in…</p>
        ) : LOGIN_PROVIDERS.length === 0 ? (
          <p className="text-app-fg-subtle">
            No log-in providers are configured on this deployment.
          </p>
        ) : (
          <div className="grid gap-2">
            {LOGIN_PROVIDERS.map(({ id, label }) => {
              const Icon = PROVIDER_ICON[id];
              return (
                <Button
                  key={id}
                  variant="outline"
                  disabled={verifying !== null}
                  onClick={() => signIn(id)}
                >
                  <Icon size={16} stroke={1.75} />
                  {verifying === id ? "Verify it in your Google Account" : label}
                </Button>
              );
            })}
          </div>
        )}

        {account.loginError && <p className="text-destructive">{account.loginError}</p>}
      </DialogContent>
    </Dialog>
  );
}
