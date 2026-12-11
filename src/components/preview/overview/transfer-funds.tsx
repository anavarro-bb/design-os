"use client";

import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ACCOUNTS = [
  { value: "checking", label: "Main Checking (-8402) — $12,450.00" },
  { value: "savings", label: "High Yield Savings (-1192) — $42,100.00" },
];

const SUMMARY = [
  ["Estimated arrival", "Today, Apr 14"],
  ["Transaction fee", "$0.00"],
  ["Total amount", "$1,200.00"],
];

/** A money-movement form with account pickers and a confirmation summary. */
export function TransferFunds() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Transfer Funds</CardTitle>
        <CardDescription>Move money between your connected accounts.</CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon" aria-label="Dismiss">
            <X size={16} strokeWidth={1.75} />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-5">
        <Field>
          <FieldLabel htmlFor="transfer-amount">Amount to Transfer</FieldLabel>
          <Input id="transfer-amount" defaultValue="$ 1,200.00" />
        </Field>

        <Field>
          <FieldLabel htmlFor="transfer-from">From Account</FieldLabel>
          <Select defaultValue="checking">
            <SelectTrigger id="transfer-from" className="w-full">
              <SelectValue>
                {(value: string) => (
                  <span className="truncate">
                    {ACCOUNTS.find((a) => a.value === value)?.label ?? value}
                  </span>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {ACCOUNTS.map((a) => (
                <SelectItem
                  key={a.value}
                  value={a.value}
                  className="[&>*:first-child]:min-w-0"
                >
                  <span className="min-w-0 truncate">{a.label}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <Field>
          <FieldLabel htmlFor="transfer-to">To Account</FieldLabel>
          <Select defaultValue="savings">
            <SelectTrigger id="transfer-to" className="w-full">
              <SelectValue>
                {(value: string) => (
                  <span className="truncate">
                    {ACCOUNTS.find((a) => a.value === value)?.label ?? value}
                  </span>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {ACCOUNTS.map((a) => (
                <SelectItem
                  key={a.value}
                  value={a.value}
                  className="[&>*:first-child]:min-w-0"
                >
                  <span className="min-w-0 truncate">{a.label}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <dl className="space-y-2 text-sm">
          {SUMMARY.map(([label, value], i) => (
            <div key={label} className="flex justify-between gap-2">
              <dt className="min-w-0 truncate text-muted-foreground">{label}</dt>
              <dd className={`shrink-0 ${i === SUMMARY.length - 1 ? "font-medium" : ""}`}>{value}</dd>
            </div>
          ))}
        </dl>

        <Button className="w-full">Confirm Transfer</Button>
      </CardContent>
    </Card>
  );
}
