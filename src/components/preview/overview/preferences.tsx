"use client";

import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

const CURRENCIES = [
  { value: "usd", label: "USD — United States Dollar" },
  { value: "eur", label: "EUR — Euro" },
];

export function Preferences() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Preferences</CardTitle>
        <CardDescription>Manage your account settings and notifications.</CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon" aria-label="Dismiss">
            <X size={16} strokeWidth={1.75} />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-5">
        <Field>
          <FieldLabel htmlFor="default-currency">Default Currency</FieldLabel>
          <Select defaultValue="usd">
            <SelectTrigger id="default-currency" className="w-full">
              <SelectValue>
                {(value: string) => (
                  <span className="truncate">
                    {CURRENCIES.find((c) => c.value === value)?.label ?? value}
                  </span>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {CURRENCIES.map((c) => (
                <SelectItem
                  key={c.value}
                  value={c.value}
                  className="[&>*:first-child]:min-w-0"
                >
                  <span className="min-w-0 truncate">{c.label}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field orientation="horizontal">
          <FieldLabel htmlFor="public-stats">Public Statistics</FieldLabel>
          <Switch id="public-stats" defaultChecked />
        </Field>
        <FieldDescription>
          Allow others to see your total stream count and listening activity.
        </FieldDescription>
        <Field orientation="horizontal">
          <FieldLabel htmlFor="email-notifications">Email Notifications</FieldLabel>
          <Switch id="email-notifications" defaultChecked />
        </Field>
        <FieldDescription>
          Monthly royalty reports and distribution updates
        </FieldDescription>
        <div className="flex items-center justify-between gap-2 pt-1">
          <Button variant="outline" size="sm">
            Reset
          </Button>
          <Button size="sm">Save Preferences</Button>
        </div>
      </CardContent>
    </Card>
  );
}
