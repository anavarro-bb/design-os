import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";

const THUMBS = ["Front", "Side", "Detail", "In use"];

export default function ProductHeader2() {
  return (
    <div className="bg-background grid gap-6 px-6 py-10 md:grid-cols-[96px_1fr_auto]">
      <div className="flex gap-2 md:flex-col">
        {THUMBS.map((t) => (
          <AspectRatio key={t} ratio={1} className="bg-muted w-16 shrink-0 rounded-md md:w-full">
            <span className="text-muted-foreground absolute inset-0 grid place-items-center text-[10px]">{t}</span>
          </AspectRatio>
        ))}
      </div>
      <AspectRatio ratio={4 / 3} className="bg-muted rounded-lg">
        <span className="text-muted-foreground absolute inset-0 grid place-items-center text-sm">Nimbus Backpack</span>
      </AspectRatio>
      <div className="md:w-56">
        <h1 className="text-xl font-semibold tracking-tight">Nimbus Backpack</h1>
        <p className="mt-2 text-xl font-semibold">$129.00</p>
        <Button className="mt-4 w-full">Add to cart</Button>
      </div>
    </div>
  );
}
