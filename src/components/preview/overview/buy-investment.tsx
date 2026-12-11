"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ORDER_TYPES = [
  { value: "market", label: "Market Order" },
  { value: "limit", label: "Limit Order" },
];

const SUMMARY = [
  ["Estimated Shares", "1.95"],
  ["Buying Power", "$12,450.00"],
];

/** A trade-ticket form: amount, order type, derived summary rows and a primary action. */
export function BuyInvestment() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Buy Investment</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <Field>
          <FieldLabel htmlFor="invest-amount">Amount to Invest</FieldLabel>
          <Input id="invest-amount" defaultValue="$ 1,000.00" />
        </Field>

        <Field>
          <FieldLabel htmlFor="order-type">Order Type</FieldLabel>
          <Select defaultValue="market">
            <SelectTrigger id="order-type" className="w-full">
              <SelectValue>
                {(value: string) => (
                  <span className="truncate">
                    {ORDER_TYPES.find((o) => o.value === value)?.label ?? value}
                  </span>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {ORDER_TYPES.map((o) => (
                <SelectItem
                  key={o.value}
                  value={o.value}
                  className="[&>*:first-child]:min-w-0"
                >
                  <span className="min-w-0 truncate">{o.label}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldDescription>Market orders execute at the current price.</FieldDescription>
        </Field>

        <dl className="space-y-2 text-sm">
          {SUMMARY.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-2">
              <dt className="min-w-0 truncate text-muted-foreground">{label}</dt>
              <dd className="shrink-0 font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        <Button className="w-full">Review Order</Button>

        <p className="text-muted-foreground text-xs">
          Trades are typically executed within minutes during market hours.
        </p>
      </CardContent>
    </Card>
  );
}
