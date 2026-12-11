import { AlertTriangle, FilePenLine, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";

const ACTIONS = [
  { icon: FilePenLine, title: "Overwrite tokens.css", desc: "Replaces 32 color tokens with the new palette.", risk: "Low" },
  { icon: Trash2, title: "Delete legacy-theme.css", desc: "This file is no longer referenced by the registry.", risk: "Medium" },
];

export default function Agent8() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-lg rounded-xl border p-4">
        <div className="mb-3 flex items-center gap-2">
          <AlertTriangle size={16} strokeWidth={1.75} className="text-destructive" />
          <p className="text-sm font-medium">Approval needed before applying changes</p>
        </div>
        <ItemGroup>
          {ACTIONS.map((action) => (
            <Item key={action.title} variant="outline" size="sm">
              <ItemMedia variant="icon">
                <action.icon size={16} strokeWidth={1.75} className="text-muted-foreground" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{action.title}</ItemTitle>
                <ItemDescription>{action.desc}</ItemDescription>
              </ItemContent>
              <Badge variant={action.risk === "Low" ? "secondary" : "outline"}>{action.risk} risk</Badge>
            </Item>
          ))}
        </ItemGroup>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="outline" size="sm">Reject</Button>
          <Button size="sm">Approve both</Button>
        </div>
      </div>
    </div>
  );
}
