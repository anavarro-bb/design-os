import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ProductHeader7() {
  return (
    <div className="bg-background px-6 py-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Meridian Mechanical Keyboard</h1>
          <p className="mt-1 text-xl font-semibold">$179.00</p>
        </div>
        <Button>Add to cart</Button>
      </div>
      <Tabs defaultValue="description" className="mt-6">
        <TabsList variant="line">
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="specs">Specs</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
        </TabsList>
        <TabsContent value="description" className="text-muted-foreground mt-3">
          Hot-swappable switches, PBT keycaps, USB-C, 2-year warranty.
        </TabsContent>
        <TabsContent value="specs" className="text-muted-foreground mt-3">
          75% layout · 1.2kg · Aluminum top plate.
        </TabsContent>
        <TabsContent value="reviews" className="text-muted-foreground mt-3">
          4.7 average across 212 reviews.
        </TabsContent>
      </Tabs>
    </div>
  );
}
