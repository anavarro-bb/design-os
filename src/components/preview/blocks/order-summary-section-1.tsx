import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const ROWS = [
  { label: "Subtotal", value: "$168.00" },
  { label: "Shipping", value: "$6.50" },
  { label: "Tax", value: "$13.44" },
];

export default function OrderSummarySection1() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-sm">
        <CardHeader>
          <CardTitle>Order summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5">
          {ROWS.map((row) => (
            <div key={row.label} className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{row.label}</span>
              <span>{row.value}</span>
            </div>
          ))}
          <Separator className="my-1" />
          <div className="flex items-center justify-between text-base font-semibold">
            <span>Total</span>
            <span>$187.94</span>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full">Place order</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
