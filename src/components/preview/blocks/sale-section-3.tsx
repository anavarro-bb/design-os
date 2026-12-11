import { Lamp, Speaker, Watch } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const BUNDLE = [
  { name: "Arc Floor Lamp", icon: Lamp, price: "$210.00" },
  { name: "Orbit Speaker", icon: Speaker, price: "$149.00" },
  { name: "Field Watch", icon: Watch, price: "$320.00" },
];

export default function SaleSection3() {
  return (
    <div className="px-6 py-12">
      <Card className="mx-auto max-w-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Home starter bundle <Badge variant="secondary">Save 20%</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {BUNDLE.map((item) => (
            <div key={item.name} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <item.icon size={16} strokeWidth={1.75} className="text-muted-foreground" />
                {item.name}
              </div>
              <span className="text-muted-foreground">{item.price}</span>
            </div>
          ))}
        </CardContent>
        <CardFooter className="justify-between">
          <div>
            <span className="text-muted-foreground text-sm line-through">$679.00</span>
            <span className="ml-2 text-lg font-semibold">$543.20</span>
          </div>
          <Button>Add bundle</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
