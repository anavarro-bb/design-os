import { Image as ImageIcon } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const ITEMS = [
  { title: "Button", detail: "6 variants, 7 sizes, loading and icon-only states." },
  { title: "Data table", detail: "Sortable columns, row selection and sticky headers out of the box." },
  { title: "Command menu", detail: "Fuzzy search over actions, pages and recent items." },
];

export default function GallerySection12() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Expand to see each component</h2>
      </div>
      <Accordion className="mx-auto mt-8 max-w-2xl">
        {ITEMS.map((item) => (
          <AccordionItem key={item.title} value={item.title}>
            <AccordionTrigger>{item.title}</AccordionTrigger>
            <AccordionContent className="flex gap-4">
              <AspectRatio ratio={4 / 3} className="bg-muted text-muted-foreground flex w-32 shrink-0 items-center justify-center rounded-md border">
                <ImageIcon size={16} strokeWidth={1.5} />
              </AspectRatio>
              <p className="text-muted-foreground">{item.detail}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
