"use client";

import { Area, AreaChart } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

const PRICES = [
  { month: "Dec", price: 41 },
  { month: "Jan", price: 43 },
  { month: "Feb", price: 42 },
  { month: "Mar", price: 45 },
  { month: "Apr", price: 44 },
  { month: "May", price: 47 },
];

const CONFIG = { price: { label: "Price", color: "var(--chart-2)" } };

export function StockPerformance() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Stock Performance</CardTitle>
        <CardDescription>6-month price history.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="ticker">Ticker</Label>
          <NativeSelect id="ticker" defaultValue="voo">
            <NativeSelectOption value="voo">VOO</NativeSelectOption>
          </NativeSelect>
        </div>
        <ChartContainer config={CONFIG} className="h-24 w-full">
          <AreaChart data={PRICES} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
            <Area
              dataKey="price" type="natural" fill="var(--color-price)" fillOpacity={0.2}
              stroke="var(--color-price)" strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
