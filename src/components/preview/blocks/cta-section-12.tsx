import { ArrowRight, BookOpen, MessageCircle } from "lucide-react";
import { Item, ItemActions, ItemContent, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";
import { Button } from "@/components/ui/button";

const ACTIONS = [
  { icon: BookOpen, title: "Read the registry docs", cta: "Open docs" },
  { icon: MessageCircle, title: "Ask a question in the community", cta: "Join chat" },
];

export default function CtaSection12() {
  return (
    <div className="border-t px-6 py-10">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-semibold tracking-tight">Not ready to start a system yet?</h2>
      </div>
      <ItemGroup className="mx-auto mt-6 max-w-lg">
        {ACTIONS.map(({ icon: Icon, title, cta }) => (
          <Item key={title} variant="outline">
            <ItemMedia variant="icon">
              <Icon size={18} strokeWidth={1.75} />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{title}</ItemTitle>
            </ItemContent>
            <ItemActions>
              <Button size="sm" variant="ghost">
                {cta}
                <ArrowRight size={14} strokeWidth={2} />
              </Button>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </div>
  );
}
