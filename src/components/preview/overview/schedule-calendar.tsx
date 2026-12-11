"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

/** Fixed so the page prerenders deterministically; an unpinned `new Date()`
 *  is rejected as an unstable value in a prerendered client component. */
const MONTH = new Date("2026-05-01T00:00:00Z");
const DEFAULT_SELECTED = new Date("2026-05-15T00:00:00Z");

export function ScheduleCalendar() {
  const [selected, setSelected] = useState<Date | undefined>(DEFAULT_SELECTED);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Payout Schedule</CardTitle>
        <CardDescription>Next automatic disbursement date.</CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center">
        <Calendar
          mode="single"
          defaultMonth={MONTH}
          today={MONTH}
          selected={selected}
          onSelect={setSelected}
          disabled={{ before: MONTH }}
          className="rounded-lg border p-2"
        />
      </CardContent>
    </Card>
  );
}
