import { Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";

const ORDERS = [
  { id: "#10234", date: "Nov 12", total: "$210.00", status: "Delivered" },
  { id: "#10198", date: "Oct 28", total: "$149.00", status: "Shipped" },
  { id: "#10142", date: "Oct 03", total: "$58.00", status: "Processing" },
];

export default function Account1() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-xl font-semibold tracking-tight">Order history</h2>
        <ItemGroup className="mt-5">
          {ORDERS.map((o) => (
            <Item key={o.id} variant="outline">
              <ItemMedia variant="icon">
                <Package size={18} strokeWidth={1.75} className="text-muted-foreground" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{o.id}</ItemTitle>
                <ItemDescription>Placed {o.date} · {o.total}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Badge variant={o.status === "Delivered" ? "default" : "secondary"}>{o.status}</Badge>
                <Button size="sm" variant="outline">
                  View
                </Button>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </div>
    </div>
  );
}
