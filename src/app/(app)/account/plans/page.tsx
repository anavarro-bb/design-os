"use client";

import { IconCircleCheck } from "@tabler/icons-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DocsPage, DocsSection, SpecCard } from "@/components/editor/docs-section";
import {
  FREE_COMPONENT_LIMIT, FREE_SYSTEM_LIMIT, PLANS, isCheckoutPaused, useAccount, type PlanId,
} from "@/lib/account-store";
import { useSystem } from "@/lib/system-store";
import { componentDiffs } from "@/lib/update-run";

export default function PlansPage() {
  const { account, choosePlan, requestCheckout, finishCheckout } = useAccount();
  const { systems, system } = useSystem();
  const [pending, setPending] = useState<PlanId | null>(null);

  const systemsUsed = systems.length;
  // system.markers is keyed by marker, and one component owns several of
  // them, so the components this system has customized is the grouping the
  // Updates page already derives — not the raw marker count.
  const componentsUsed = componentDiffs(system).length;
  const systemLimitReached = systemsUsed >= FREE_SYSTEM_LIMIT;
  const componentLimitReached = componentsUsed >= FREE_COMPONENT_LIMIT;

  const buy = (planId: PlanId) => {
    const result = requestCheckout(planId);
    if (!result.ok) return;
    if (planId === "free") {
      choosePlan(planId);
      return;
    }
    setPending(planId);
    window.setTimeout(() => {
      finishCheckout();
      setPending(null);
    }, 700);
  };

  const ctaLabel = (planId: PlanId) => {
    if (planId === account.plan) return "Your plan";
    if (pending === planId) return "Opening checkout…";
    if (isCheckoutPaused(account)) return "Checkout paused";
    return planId === "free" ? "Choose plan" : "Continue to checkout";
  };

  return (
    <DocsPage>
      {/* A team's plan pays for its seats, so the page names whose plan it is. */}
      <DocsSection
        title={account.team ? "The team's plan" : "Your plan"}
        description="What each plan holds, and what you are on. Prices are in US dollars."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {PLANS.map((plan) => {
            const active = plan.id === account.plan;
            return (
              <SpecCard key={plan.id} caption={plan.price} className={active ? "ring-2 ring-app-accent" : ""}>
                <div className="flex w-full flex-col gap-3 p-6">
                  <div className="flex items-center gap-2">
                    <span className="text-app-fg">{plan.label}</span>
                    {active && <IconCircleCheck size={16} stroke={1.75} className="text-app-success-text" />}
                    {!plan.onSale && <Badge variant="outline">Not on sale</Badge>}
                  </div>
                  <p className="text-app-fg-muted">{plan.description}</p>
                  <Button
                    disabled={active}
                    variant={active ? "outline" : "default"}
                    onClick={() => buy(plan.id)}
                  >
                    {ctaLabel(plan.id)}
                  </Button>
                </div>
              </SpecCard>
            );
          })}
        </div>

        {!account.signedIn && <p className="text-app-fg-subtle">Log in to buy a plan.</p>}
        {account.checkoutError && (
          <p className="text-destructive">{account.checkoutError}</p>
        )}
        <p className="text-app-fg-subtle">
          This clone never talks to a payment provider. Choosing a plan only changes what is
          stored on this device.
        </p>
      </DocsSection>

      <DocsSection
        title="Free plan limits"
        description="The free plan holds a few systems and a few customized components per system."
      >
        <div className="grid gap-[var(--app-row-gap)]">
          <div className="flex items-center justify-between rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface px-4 py-3">
            <span className="text-app-fg-muted">
              {systemsUsed} / {FREE_SYSTEM_LIMIT} systems
            </span>
            {systemLimitReached ? (
              <Badge variant="destructive">Limit reached</Badge>
            ) : (
              <span className="text-app-fg-subtle">System limit reached at {FREE_SYSTEM_LIMIT}</span>
            )}
          </div>
          {systemLimitReached && (
            <p className="text-destructive">
              Limit reached: the free plan holds {FREE_SYSTEM_LIMIT} systems. System limit reached.
            </p>
          )}

          <div className="flex items-center justify-between rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface px-4 py-3">
            <span className="text-app-fg-muted">
              {componentsUsed} / {FREE_COMPONENT_LIMIT} customized components
            </span>
            {componentLimitReached ? (
              <Badge variant="destructive">Limit reached</Badge>
            ) : (
              <span className="text-app-fg-subtle">Component limit reached at {FREE_COMPONENT_LIMIT}</span>
            )}
          </div>
          {componentLimitReached && (
            <p className="text-destructive">
              Limit reached: the free plan holds {FREE_COMPONENT_LIMIT} customized components per
              system. Component limit reached.
            </p>
          )}
        </div>
      </DocsSection>
    </DocsPage>
  );
}
