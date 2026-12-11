import { BadgePercent } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function OrderSummarySection2() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-sm">
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Order summary</CardTitle>
          <Badge variant="secondary">
            <BadgePercent size={12} />
            SAVE15
          </Badge>
        </CardHeader>
        <CardContent className="space-y-2.5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>$240.00</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Discount (15%)</span>
            <span className="text-primary">−$36.00</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Shipping</span>
            <span>$0.00</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Tax</span>
            <span>$16.32</span>
          </div>
          <Separator className="my-1" />
          <div className="flex items-center justify-between text-base font-semibold">
            <span>Total</span>
            <span>$220.32</span>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full">Place order</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
