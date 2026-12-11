import { GitBranch, Hash, Layers, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldTitle } from "@/components/ui/field";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";

const INTEGRATIONS = [
  { icon: Layers, name: "Figma", desc: "Sync tokens straight from your library.", connected: true },
  { icon: GitBranch, name: "GitHub", desc: "Open pull requests for component changes.", connected: true },
  { icon: Hash, name: "Slack", desc: "Post a message when a block ships.", connected: false },
  { icon: MessageSquare, name: "Linear", desc: "Turn design review notes into issues.", connected: false },
];

export default function Settings9() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-lg">
        <FieldTitle className="text-base">Integrations</FieldTitle>
        <p className="text-muted-foreground mt-1 text-sm">Connect the tools your team already uses.</p>
        <ItemGroup className="mt-5">
          {INTEGRATIONS.map((i) => (
            <Item key={i.name} variant="outline">
              <ItemMedia variant="icon">
                <i.icon size={16} strokeWidth={1.75} />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>
                  {i.name}
                  {i.connected && <Badge variant="secondary">Connected</Badge>}
                </ItemTitle>
                <ItemDescription>{i.desc}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button variant={i.connected ? "outline" : "default"} size="sm">
                  {i.connected ? "Manage" : "Connect"}
                </Button>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </div>
    </div>
  );
}
