import { Image as ImageIcon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const ITEMS = [
  { title: "Checkout redesign", author: "Priya Raman", initials: "PR" },
  { title: "Settings overhaul", author: "Marcus Webb", initials: "MW" },
  { title: "Reporting dashboard", author: "Ines Novak", initials: "IN" },
];

export default function GallerySection13() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Shipped by the community</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-3">
        {ITEMS.map((item) => (
          <div key={item.title}>
            <AspectRatio ratio={4 / 3} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
              <ImageIcon size={20} strokeWidth={1.5} />
            </AspectRatio>
            <div className="mt-2 flex items-center gap-2">
              <Avatar size="sm">
                <AvatarFallback>{item.initials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-muted-foreground text-xs">{item.author}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
