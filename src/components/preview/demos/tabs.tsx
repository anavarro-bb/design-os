import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function TabsDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Default">
        <Tabs defaultValue="light" className="w-full max-w-md">
          <TabsList>
            <TabsTrigger value="light">Light</TabsTrigger>
            <TabsTrigger value="dark">Dark</TabsTrigger>
            <TabsTrigger value="theme">Theme</TabsTrigger>
          </TabsList>
          <TabsContent value="light" className="text-muted-foreground text-sm">
            32 light tokens, none overridden.
          </TabsContent>
          <TabsContent value="dark" className="text-muted-foreground text-sm">
            32 dark tokens, none overridden.
          </TabsContent>
          <TabsContent value="theme" className="text-muted-foreground text-sm">
            Radius, fonts and chart ramp.
          </TabsContent>
        </Tabs>
      </VariantRow>
      <VariantRow title="Line variant">
        <Tabs defaultValue="all" className="w-full max-w-md">
          <TabsList variant="line">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="stable">Stable</TabsTrigger>
            <TabsTrigger value="beta">Beta</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="text-muted-foreground text-sm">
            24 components in the registry.
          </TabsContent>
          <TabsContent value="stable" className="text-muted-foreground text-sm">
            19 stable components.
          </TabsContent>
          <TabsContent value="beta" className="text-muted-foreground text-sm">
            5 components in beta.
          </TabsContent>
        </Tabs>
      </VariantRow>
      <VariantRow title="Vertical">
        <Tabs defaultValue="color" orientation="vertical" className="w-full max-w-md">
          <TabsList>
            <TabsTrigger value="color">Color</TabsTrigger>
            <TabsTrigger value="type">Typography</TabsTrigger>
            <TabsTrigger value="radius">Radius</TabsTrigger>
          </TabsList>
          <TabsContent value="color" className="text-muted-foreground text-sm">
            Neutral base, 5 accent ramps.
          </TabsContent>
          <TabsContent value="type" className="text-muted-foreground text-sm">
            Inter for UI, Geist Mono for code.
          </TabsContent>
          <TabsContent value="radius" className="text-muted-foreground text-sm">
            0.625rem across sm, md, lg and xl.
          </TabsContent>
        </Tabs>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-full max-w-md rounded-lg border p-3">
          <Tabs defaultValue="preview">
            <TabsList>
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="code">Code</TabsTrigger>
            </TabsList>
            <TabsContent value="preview" className="pt-3 text-sm text-muted-foreground">
              Live render of the selected component.
            </TabsContent>
            <TabsContent value="code" className="pt-3 font-mono text-xs text-muted-foreground">
              {'<Button variant="outline">Export</Button>'}
            </TabsContent>
          </Tabs>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
