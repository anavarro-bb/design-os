import { Image as ImageIcon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const ITEMS = [
  { title: "Nocturne theme", caption: "Dark, high-contrast preset built for data-dense screens." },
  { title: "Daybreak theme", caption: "Light preset tuned for long reading sessions." },
  { title: "Field theme", caption: "Warm neutral preset for consumer-facing surfaces." },
];

export default function GallerySection4() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Presets built on the same tokens</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-3">
        {ITEMS.map((item) => (
          <figure key={item.title}>
            <AspectRatio ratio={4 / 3} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
              <ImageIcon size={20} strokeWidth={1.5} />
            </AspectRatio>
            <figcaption className="mt-2">
              <p className="text-sm font-medium">{item.title}</p>
              <p className="text-muted-foreground text-xs">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
