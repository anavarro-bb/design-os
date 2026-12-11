import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function HeaderSection20() {
  return (
    <div className="bg-background flex items-center justify-between border-b px-6 py-3">
      <span className="text-base font-semibold tracking-tight">Palette</span>
      <Tabs defaultValue="product">
        <TabsList variant="line">
          <TabsTrigger value="product">Product</TabsTrigger>
          <TabsTrigger value="pricing">Pricing</TabsTrigger>
          <TabsTrigger value="docs">Docs</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
