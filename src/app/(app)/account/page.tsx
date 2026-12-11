"use client";

import { IconBrandGithub, IconBrandGoogle, IconKey } from "@tabler/icons-react";
import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DocsPage, DocsSection, SpecCard } from "@/components/editor/docs-section";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { PLANS, isOutOfAiUsage, useAccount } from "@/lib/account-store";

export default function AccountPage() {
  const { account, login, setApiKey, setObservability } = useAccount();
  const [apiKeyDraft, setApiKeyDraft] = useState(account.apiKey);
  const plan = PLANS.find((p) => p.id === account.plan);
  const outOfUsage = isOutOfAiUsage(account);

  return (
    <DocsPage>
      <DocsSection
        title="Your account"
        description="Who you are signed in as, and your plan."
      >
        {!account.signedIn ? (
          <SpecCard caption="signed out">
            <div className="flex w-full flex-col items-center gap-3 p-8">
              <p className="text-app-fg-subtle">Log in first</p>
              <div className="grid gap-2">
                <Button variant="outline" onClick={() => login("github")}>
                  <IconBrandGithub size={16} stroke={1.75} />
                  Log in with GitHub
                </Button>
                <Button variant="outline" onClick={() => login("google")}>
                  <IconBrandGoogle size={16} stroke={1.75} />
                  Log in with Google
                </Button>
              </div>
              {account.loginError && (
                <p className="text-destructive">{account.loginError}</p>
              )}
            </div>
          </SpecCard>
        ) : (
          <SpecCard caption={account.email}>
            <div className="flex w-full items-center gap-3 p-6">
              <Avatar size="lg">
                <AvatarFallback>{account.name.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-app-fg">{account.name}</p>
                <p className="text-app-fg-subtle">{account.email}</p>
              </div>
              <Badge variant="secondary">{plan?.label}</Badge>
            </div>
          </SpecCard>
        )}
      </DocsSection>

      {account.signedIn && (
        <>
          <DocsSection
            title="Observability"
            description="Trace this account's own activity in the system it is building."
          >
            <div className="flex items-center justify-between rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface px-4 py-3">
              <Label htmlFor="observability">Observability</Label>
              <Switch
                id="observability"
                checked={account.observability}
                onCheckedChange={setObservability}
              />
            </div>
          </DocsSection>

          <DocsSection
            title="AI usage"
            description="What came with your plan, and your own key once that runs out."
          >
            <div className="grid gap-4">
              <div className="flex items-center justify-between rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface px-4 py-3">
                <span className="text-app-fg-muted">
                  {account.aiUsageUsed} / {account.aiUsageLimit} AI credits used
                </span>
                {outOfUsage && <Badge variant="destructive">Out of AI usage</Badge>}
              </div>

              {outOfUsage && (
                <Alert variant="destructive">
                  <AlertTitle>You are out of AI usage.</AlertTitle>
                  <AlertDescription>
                    {account.plan === "lifetime"
                      ? "You have used the AI usage that came with Lifetime. To keep going, add your own API key."
                      : "You are out of AI usage. A top-up is good for twelve months."}
                  </AlertDescription>
                </Alert>
              )}

              <Field>
                <FieldLabel htmlFor="api-key">Add your API key</FieldLabel>
                <div className="flex gap-2">
                  <Input
                    id="api-key"
                    type="password"
                    placeholder="sk-..."
                    value={apiKeyDraft}
                    onChange={(e) => setApiKeyDraft(e.target.value)}
                  />
                  <Button variant="outline" onClick={() => setApiKey(apiKeyDraft)}>
                    <IconKey size={16} stroke={1.75} />
                    Save
                  </Button>
                </div>
                <FieldDescription>Stored on this device only. Never sent anywhere.</FieldDescription>
              </Field>
            </div>
          </DocsSection>
        </>
      )}
    </DocsPage>
  );
}
