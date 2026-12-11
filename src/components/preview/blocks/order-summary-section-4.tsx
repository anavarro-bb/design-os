import { Check, Package, Truck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const STEPS = [
  { label: "Order placed", time: "Mon, Nov 24 · 9:12 AM", icon: Check, done: true },
  { label: "Processing", time: "Mon, Nov 24 · 2:40 PM", icon: Package, done: true },
  { label: "Shipped", time: "Tue, Nov 25 · 8:05 AM", icon: Truck, done: true },
  { label: "Out for delivery", time: "Estimated Nov 27", icon: Truck, done: false },
];

export default function OrderSummarySection4() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-sm">
        <CardHeader>
          <CardTitle>Order #BB-10284</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="relative space-y-6 border-l border-border pl-6">
            {STEPS.map((step) => (
              <li key={step.label} className="relative">
                <span
                  className={
                    "absolute -left-[1.78rem] grid size-6 place-items-center rounded-full border " +
                    (step.done
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground")
                  }
                >
                  <step.icon size={12} />
                </span>
                <p className={step.done ? "text-sm font-medium" : "text-sm font-medium text-muted-foreground"}>
                  {step.label}
                </p>
                <p className="text-xs text-muted-foreground">{step.time}</p>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
