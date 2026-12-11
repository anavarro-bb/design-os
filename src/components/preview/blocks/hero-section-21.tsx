import { Palette, Puzzle, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item";

const FEATURES = [
  { icon: Palette, title: "Token studio", description: "Edit every color and radius live." },
  { icon: Puzzle, title: "120+ primitives", description: "Every shadcn component, pre-wired." },
  { icon: Rocket, title: "One-command export", description: "Publish a registry your CLI installs." },
];

export default function HeroSection21() {
  return (
    <div className="px-6 py-20 text-center">
      <h1 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-balance">
        From token to registry, in one workspace
      </h1>
      <p className="text-muted-foreground mx-auto mt-4 max-w-lg text-pretty">
        Design, preview and export your system without leaving the browser.
      </p>
      <Button className="mt-6">Start building</Button>
      <div className="mx-auto mt-12 grid max-w-3xl gap-3 text-left sm:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, description }) => (
          <Item key={title} variant="outline">
            <ItemMedia variant="icon">
              <Icon size={18} strokeWidth={1.75} />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{title}</ItemTitle>
              <ItemDescription>{description}</ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </div>
    </div>
  );
}
