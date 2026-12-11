"use client";

import { Image as ImageIcon } from "lucide-react";
import { useState } from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";

const CATEGORIES = ["All", "Forms", "Navigation", "Feedback"] as const;
const ITEMS = [
  { label: "Login form", category: "Forms" },
  { label: "Checkout form", category: "Forms" },
  { label: "Sidebar nav", category: "Navigation" },
  { label: "Breadcrumbs", category: "Navigation" },
  { label: "Toast", category: "Feedback" },
  { label: "Empty state", category: "Feedback" },
];

export default function GallerySection5() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");
  const filtered = active === "All" ? ITEMS : ITEMS.filter((item) => item.category === active);

  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Browse by pattern</h2>
      </div>
      <div className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2">
        {CATEGORIES.map((category) => (
          <Button key={category} size="sm" variant={active === category ? "default" : "outline"} onClick={() => setActive(category)}>
            {category}
          </Button>
        ))}
      </div>
      <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-3">
        {filtered.map((item) => (
          <AspectRatio key={item.label} ratio={4 / 3} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
            <div className="flex flex-col items-center gap-1.5">
              <ImageIcon size={18} strokeWidth={1.5} />
              <span className="text-xs">{item.label}</span>
            </div>
          </AspectRatio>
        ))}
      </div>
    </div>
  );
}
