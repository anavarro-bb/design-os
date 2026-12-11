import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";
import { MapPin } from "lucide-react";

const OFFICES = [
  { city: "Valencia", address: "Carrer de Colón 14, 46004" },
  { city: "Dubai", address: "DIFC, Gate Village 10" },
  { city: "London", address: "71 Shoreditch High St, E1 6JQ" },
];

export default function ContactSection6() {
  return (
    <div className="bg-background px-6 py-14">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight">Our offices</h2>
        <p className="text-muted-foreground mt-2 text-sm">Stop by, or reach the nearest team by email.</p>
        <ItemGroup className="mt-6">
          {OFFICES.map((o) => (
            <Item key={o.city} variant="outline">
              <ItemMedia variant="icon">
                <MapPin size={16} strokeWidth={1.75} />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{o.city}</ItemTitle>
                <ItemDescription>{o.address}</ItemDescription>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
      </div>
    </div>
  );
}
