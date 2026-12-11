import { Code2, Gauge, GitBranch, Lock } from "lucide-react";
import {
  Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemSeparator, ItemTitle,
} from "@/components/ui/item";

const ROWS = [
  { icon: Code2, title: "Component registry", body: "Ship your system as code engineering can install with one command." },
  { icon: Gauge, title: "Contrast linting", body: "Flag failing color pairs before they reach a pull request." },
  { icon: GitBranch, title: "Version history", body: "Every token change is tracked and reversible." },
  { icon: Lock, title: "Role-based access", body: "Designers tune tokens, engineers approve the export." },
];

export default function Feature4() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Platform</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">One system, fully governed</h2>
      </div>
      <ItemGroup className="mx-auto mt-10 max-w-2xl">
        {ROWS.map(({ icon: Icon, title, body }, i) => (
          <div key={title}>
            <Item>
              <ItemMedia>
                <div className="bg-muted text-foreground grid size-9 place-items-center rounded-lg">
                  <Icon size={16} strokeWidth={1.75} />
                </div>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{title}</ItemTitle>
                <ItemDescription>{body}</ItemDescription>
              </ItemContent>
            </Item>
            {i < ROWS.length - 1 && <ItemSeparator />}
          </div>
        ))}
      </ItemGroup>
    </div>
  );
}
