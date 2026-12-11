"use client";

import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DATA = [
  { month: "Dec", revenue: 18200, spend: 9400 },
  { month: "Jan", revenue: 21400, spend: 10800 },
  { month: "Feb", revenue: 19800, spend: 9900 },
  { month: "Mar", revenue: 26300, spend: 12100 },
  { month: "Apr", revenue: 24100, spend: 11600 },
  { month: "May", revenue: 29700, spend: 13200 },
];

const CONFIG = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
  spend: { label: "Spend", color: "var(--chart-3)" },
};

export function AnalyticsTabs() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Account Analytics</CardTitle>
        <CardDescription>Revenue and spend, last 6 months.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="revenue">
          <TabsList>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
            <TabsTrigger value="spend">Spend trend</TabsTrigger>
          </TabsList>
          <TabsContent value="revenue">
            <ChartContainer config={CONFIG} className="h-48 w-full">
              <BarChart data={DATA}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
              </BarChart>
            </ChartContainer>
          </TabsContent>
          <TabsContent value="spend">
            <ChartContainer config={CONFIG} className="h-48 w-full">
              <LineChart data={DATA}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line dataKey="spend" stroke="var(--color-spend)" strokeWidth={2} dot={false} />
              </LineChart>
            </ChartContainer>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
