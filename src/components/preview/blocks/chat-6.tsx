import { MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

const PROMPTS = [
  "Generate a dark theme from my current tokens",
  "Export this system as a Tailwind config",
  "Review contrast on my primary button",
];

export default function Chat6() {
  return (
    <div className="px-6 py-10">
      <Empty className="mx-auto max-w-md border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <MessageSquare size={18} strokeWidth={1.75} />
          </EmptyMedia>
          <EmptyTitle>Start a conversation</EmptyTitle>
          <EmptyDescription>Ask the design agent about your tokens, components or registry.</EmptyDescription>
        </EmptyHeader>
        <div className="flex w-full max-w-sm flex-col gap-2">
          {PROMPTS.map((prompt) => (
            <Button key={prompt} variant="outline" size="sm" className="h-auto justify-start py-2 text-left whitespace-normal">
              {prompt}
            </Button>
          ))}
        </div>
      </Empty>
    </div>
  );
}
