"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

/** Fixed so the page prerenders deterministically; an unpinned `new Date()`
 *  is rejected as an unstable value in a prerendered client component. */
const MONTH = new Date("2026-12-01T00:00:00Z");
const SELECTED = new Date("2026-12-02T00:00:00Z");

const PAYMENTS = [
  { name: "Netflix Subscription", date: "Apr 15, 2024", amount: "$19.99" },
  { name: "Rent Payment", date: "Apr 1, 2024", amount: "$2,400.00" },
  { name: "Auto Insurance", date: "Apr 22, 2024", amount: "$186.00" },
];

export function UpcomingPayments() {
  const [selected, setSelected] = useState<Date | undefined>(SELECTED);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Payments</CardTitle>
        <CardDescription>Select a date to view scheduled payments.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Calendar
          mode="single"
          defaultMonth={MONTH}
          today={MONTH}
          selected={selected}
          onSelect={setSelected}
          className="w-full p-0"
        />
        <div className="divide-y">
          {PAYMENTS.map((p) => (
            <div key={p.name} className="flex items-start justify-between gap-2 py-2.5 first:pt-0 last:pb-0">
              <div className="min-w-0">
                <p className="truncate font-medium">{p.name}</p>
                <p className="text-muted-foreground text-xs">{p.date}</p>
              </div>
              <p className="shrink-0 font-medium tabular-nums">{p.amount}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
