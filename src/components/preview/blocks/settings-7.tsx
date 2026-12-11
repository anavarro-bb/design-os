import { Copy, Eye, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldTitle } from "@/components/ui/field";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item";

const KEYS = [
  { name: "Production", value: "sk_live_••••••••a1f3", status: "active" as const },
  { name: "Staging", value: "sk_test_••••••••7c92", status: "active" as const },
  { name: "Old CI key", value: "sk_test_••••••••002e", status: "revoked" as const },
];

export default function Settings7() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-lg">
        <div className="flex items-end justify-between">
          <FieldTitle className="text-base">API keys</FieldTitle>
          <Button size="sm">Generate key</Button>
        </div>
        <ItemGroup className="mt-5">
          {KEYS.map((k) => (
            <Item key={k.name} variant="outline" size="sm">
              <ItemContent>
                <ItemTitle>
                  {k.name}
                  {k.status === "revoked" && <Badge variant="outline">Revoked</Badge>}
                </ItemTitle>
                <ItemDescription className="font-mono">{k.value}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button variant="ghost" size="icon-sm" aria-label="Reveal">
                  <Eye size={14} strokeWidth={1.75} />
                </Button>
                <Button variant="ghost" size="icon-sm" aria-label="Copy">
                  <Copy size={14} strokeWidth={1.75} />
                </Button>
                <Button variant="ghost" size="icon-sm" aria-label="Revoke">
                  <Trash2 size={14} strokeWidth={1.75} />
                </Button>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </div>
    </div>
  );
}
