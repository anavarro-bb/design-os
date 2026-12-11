"use client";

import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, XAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent,
} from "@/components/ui/chart";
import { VariantGrid, VariantRow } from "../variant-grid";

const DATA = [
  { month: "Dec", light: 18, dark: 12 },
  { month: "Jan", light: 24, dark: 16 },
  { month: "Feb", light: 21, dark: 19 },
  { month: "Mar", light: 32, dark: 24 },
  { month: "Apr", light: 27, dark: 22 },
  { month: "May", light: 35, dark: 29 },
];

const CONFIG = {
  light: { label: "Light tokens", color: "var(--chart-1)" },
  dark: { label: "Dark tokens", color: "var(--chart-3)" },
};

const DISTRIBUTION = [
  { status: "stable", value: 48, fill: "var(--color-stable)" },
  { status: "beta", value: 21, fill: "var(--color-beta)" },
  { status: "deprecated", value: 9, fill: "var(--color-deprecated)" },
];

const DISTRIBUTION_CONFIG = {
  value: { label: "Components" },
  stable: { label: "Stable", color: "var(--chart-1)" },
  beta: { label: "Beta", color: "var(--chart-2)" },
  deprecated: { label: "Deprecated", color: "var(--chart-4)" },
};

export default function ChartDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Bar chart">
        <ChartContainer config={CONFIG} className="h-56 w-full max-w-lg">
          <BarChart data={DATA}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="light" fill="var(--color-light)" radius={4} />
            <Bar dataKey="dark" fill="var(--color-dark)" radius={4} />
          </BarChart>
        </ChartContainer>
      </VariantRow>
      <VariantRow title="Line chart">
        <ChartContainer config={CONFIG} className="h-56 w-full max-w-lg">
          <LineChart data={DATA}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line dataKey="light" stroke="var(--color-light)" strokeWidth={2} dot={false} />
            <Line dataKey="dark" stroke="var(--color-dark)" strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
      </VariantRow>
      <VariantRow title="Area chart (stacked)">
        <ChartContainer config={CONFIG} className="h-56 w-full max-w-lg">
          <AreaChart data={DATA}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              dataKey="light" type="natural" fill="var(--color-light)" fillOpacity={0.3}
              stroke="var(--color-light)" stackId="a"
            />
            <Area
              dataKey="dark" type="natural" fill="var(--color-dark)" fillOpacity={0.3}
              stroke="var(--color-dark)" stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </VariantRow>
      <VariantRow title="Pie / donut">
        <ChartContainer config={DISTRIBUTION_CONFIG} className="h-56 w-full max-w-xs">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="status" hideLabel />} />
            <Pie data={DISTRIBUTION} dataKey="value" nameKey="status" innerRadius={50} strokeWidth={4}>
              {DISTRIBUTION.map((entry) => (
                <Cell key={entry.status} fill={entry.fill} />
              ))}
            </Pie>
            <ChartLegend content={<ChartLegendContent nameKey="status" />} />
          </PieChart>
        </ChartContainer>
      </VariantRow>
      <VariantRow title="In context">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Token adoption</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={CONFIG} className="h-32 w-full">
              <BarChart data={DATA}>
                <Bar dataKey="light" fill="var(--color-light)" radius={3} />
                <Bar dataKey="dark" fill="var(--color-dark)" radius={3} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </VariantRow>
    </VariantGrid>
  );
}
