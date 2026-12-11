import { ArrowRight, Lamp, Speaker } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const ITEMS = [
  { name: "Arc Floor Lamp", price: "$210.00", icon: Lamp },
  { name: "Orbit Speaker", price: "$149.00", icon: Speaker },
];

export default function ProductCategorySection3() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1.1fr_1fr]">
        <AspectRatio ratio={4 / 3} className="overflow-hidden rounded-xl bg-muted">
          <div className="flex h-full flex-col justify-end p-6">
            <p className="text-muted-foreground text-sm font-medium">Edit</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight">Quiet corners, lit well</h2>
            <p className="text-muted-foreground mt-2 max-w-sm text-sm">
              A capsule of lighting and sound pieces built for small rooms.
            </p>
            <Button variant="outline" className="mt-4 w-fit">
              Explore the edit <ArrowRight size={14} strokeWidth={1.75} />
            </Button>
          </div>
        </AspectRatio>
        <div className="grid gap-5 sm:grid-cols-2">
          {ITEMS.map((p) => (
            <Card key={p.name}>
              <CardContent className="grid aspect-square place-items-center bg-muted/40">
                <p.icon size={28} strokeWidth={1.75} className="text-muted-foreground" />
              </CardContent>
              <CardFooter className="flex-col items-start gap-1 border-t-0 bg-transparent p-4 pt-3">
                <p className="text-sm font-medium">{p.name}</p>
                <span className="text-muted-foreground text-sm">{p.price}</span>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
