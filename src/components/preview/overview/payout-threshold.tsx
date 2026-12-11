"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";

const CURRENCIES = [
  { value: "usd", label: "USD — United States Dollar" },
  { value: "eur", label: "EUR — Euro" },
  { value: "gbp", label: "GBP — Pound Sterling" },
];

/** The slider sets the minimum payout; the figure above it reads the same value,
 *  mapped across the $0-$10,000 range the scale labels below describe. */
const DEFAULT_THRESHOLD = 25;

export function PayoutThreshold() {
  const [threshold, setThreshold] = useState(DEFAULT_THRESHOLD);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Payout Threshold</CardTitle>
        <CardDescription>
          Set the minimum balance required before a payout is triggered.
        </CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon" aria-label="Dismiss">
            <X size={16} strokeWidth={1.75} />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-5">
        <Field>
          <FieldLabel htmlFor="currency">Preferred Currency</FieldLabel>
          <Select defaultValue="usd">
            <SelectTrigger id="currency" className="w-full">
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

        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="min-w-0 truncate text-sm font-medium">Minimum Payout Amount</span>
            <span className="shrink-0 text-xl font-semibold tabular-nums">
              ${(threshold * 100).toFixed(2)}
            </span>
          </div>
          <Slider
            aria-label="Minimum Payout Amount"
            value={[threshold]}
            max={100}
            onValueChange={(value) => setThreshold(typeof value === "number" ? value : value[0])}
          />
          <div className="text-muted-foreground flex justify-between text-xs">
            <span>$50 (MIN)</span>
            <span>$10,000 (MAX)</span>
          </div>
        </div>

        <Field>
          <FieldLabel htmlFor="payout-notes">Notes</FieldLabel>
          <Textarea id="payout-notes" placeholder="Add any notes for this payout configuration..." />
        </Field>

        <Button className="w-full">Save Threshold</Button>
      </CardContent>
    </Card>
  );
}
