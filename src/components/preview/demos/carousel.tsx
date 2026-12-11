import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function CarouselDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Default">
        <Carousel className="w-full max-w-sm">
          <CarouselContent>
            {["Nova", "Classic", "Editorial", "Brutal"].map((style) => (
              <CarouselItem key={style} className="basis-1/2">
                <Card>
                  <CardContent className="flex h-28 items-center justify-center text-sm">
                    {style}
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </VariantRow>
      <VariantRow title="Single item">
        <Carousel className="w-full max-w-sm">
          <CarouselContent>
            {["Theme tokens", "Component registry", "Icon set"].map((item) => (
              <CarouselItem key={item}>
                <Card>
                  <CardContent className="flex h-28 items-center justify-center text-sm">
                    {item}
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </VariantRow>
      <VariantRow title="Vertical">
        <Carousel orientation="vertical" className="h-56 w-full max-w-xs">
          <CarouselContent className="h-56">
            {["v1.4", "v1.3", "v1.2"].map((version) => (
              <CarouselItem key={version} className="basis-1/3">
                <Card>
                  <CardContent className="flex h-14 items-center justify-center text-sm">
                    {version}
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-full max-w-sm rounded-lg border p-4">
          <p className="mb-3 text-sm font-medium">Preview themes</p>
          <Carousel opts={{ loop: true }}>
            <CarouselContent>
              {["Nova light", "Nova dark", "Editorial"].map((theme) => (
                <CarouselItem key={theme}>
                  <Card>
                    <CardContent className="flex h-20 items-center justify-center text-sm">
                      {theme}
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
