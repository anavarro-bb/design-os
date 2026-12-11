import { Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Item, ItemContent, ItemMedia, ItemTitle } from "@/components/ui/item";

const ASIDE = [
  { title: "Token layer", icon: Layers },
  { title: "Component primitives", icon: Layers },
  { title: "Published registry", icon: Layers },
];

export default function HeroSection7() {
  return (
    <div className="grid gap-10 px-6 py-20 md:grid-cols-[1.1fr_0.9fr] md:items-center">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight text-balance">
          Ship a design system, not a one-off UI kit
        </h1>
        <p className="text-muted-foreground mt-4 max-w-md text-pretty">
          Define the token layer once, generate components from it, and distribute the whole thing
          as an installable registry.
        </p>
        <Button className="mt-6">Get started</Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">What ships in the registry</CardTitle>
        </CardHeader>
        <CardContent className="gap-3 p-6 pt-0">
          {ASIDE.map(({ title, icon: Icon }) => (
            <Item key={title} variant="outline" size="sm">
              <ItemMedia variant="icon">
                <Icon size={16} strokeWidth={1.75} />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{title}</ItemTitle>
              </ItemContent>
            </Item>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
