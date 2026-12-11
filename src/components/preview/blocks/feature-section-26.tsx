"use client";

import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,
} from "@/components/ui/carousel";

const SLIDES = [
  { title: "Token editor", label: "Editor view" },
  { title: "Component preview", label: "Preview grid" },
  { title: "Registry export", label: "Export summary" },
];

export default function FeatureSection26() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Walk through the workflow</h2>
      </div>
      <Carousel className="mx-auto mt-10 max-w-md">
        <CarouselContent>
          {SLIDES.map((slide) => (
            <CarouselItem key={slide.title}>
              <AspectRatio ratio={16 / 10} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
                <span className="text-xs">{slide.label}</span>
              </AspectRatio>
              <p className="mt-2 text-center text-sm font-medium">{slide.title}</p>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
