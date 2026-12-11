import { Image as ImageIcon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const GROUPS = [
  { value: "web", label: "Web", items: ["Marketing home", "Pricing page"] },
  { value: "mobile", label: "Mobile", items: ["Onboarding", "Settings"] },
  { value: "email", label: "Email", items: ["Welcome", "Invoice"] },
];

export default function GallerySection11() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Gallery by surface</h2>
      </div>
      <Tabs defaultValue="web" className="mx-auto mt-10 max-w-3xl">
        <TabsList className="mx-auto">
          {GROUPS.map((g) => (
            <TabsTrigger key={g.value} value={g.value}>
              {g.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {GROUPS.map((g) => (
          <TabsContent key={g.value} value={g.value} className="mt-6 grid gap-4 sm:grid-cols-2">
            {g.items.map((item) => (
              <AspectRatio key={item} ratio={16 / 10} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
                <div className="flex flex-col items-center gap-1.5">
                  <ImageIcon size={18} strokeWidth={1.5} />
                  <span className="text-xs">{item}</span>
                </div>
              </AspectRatio>
            ))}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
