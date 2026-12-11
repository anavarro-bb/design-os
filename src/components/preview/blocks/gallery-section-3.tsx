"use client";

import { Image as ImageIcon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,
} from "@/components/ui/carousel";

const SLIDES = ["Marketing site", "Admin dashboard", "Mobile app", "Email templates"];

export default function GallerySection3() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Shipped with the system</h2>
      </div>
      <Carousel className="mx-auto mt-10 max-w-lg">
        <CarouselContent>
          {SLIDES.map((label) => (
            <CarouselItem key={label}>
              <AspectRatio ratio={16 / 9} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
                <div className="flex flex-col items-center gap-1.5">
                  <ImageIcon size={18} strokeWidth={1.5} />
                  <span className="text-xs">{label}</span>
                </div>
              </AspectRatio>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
