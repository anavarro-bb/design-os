import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function BubbleDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Variants">
        <BubbleGroup className="w-full max-w-md gap-2">
          <Bubble>
            <BubbleContent>Default bubble, primary surface.</BubbleContent>
          </Bubble>
          <Bubble variant="secondary">
            <BubbleContent>Secondary</BubbleContent>
          </Bubble>
          <Bubble variant="muted">
            <BubbleContent>Muted</BubbleContent>
          </Bubble>
          <Bubble variant="outline">
            <BubbleContent>Outline</BubbleContent>
          </Bubble>
          <Bubble variant="tinted">
            <BubbleContent>Tinted</BubbleContent>
          </Bubble>
          <Bubble variant="ghost">
            <BubbleContent>Ghost</BubbleContent>
          </Bubble>
          <Bubble variant="destructive">
            <BubbleContent>Destructive</BubbleContent>
          </Bubble>
        </BubbleGroup>
      </VariantRow>
      <VariantRow title="Alignment">
        <BubbleGroup className="w-full max-w-md gap-2">
          <Bubble align="start">
            <BubbleContent>Aligned to the start of the thread.</BubbleContent>
          </Bubble>
          <Bubble align="end">
            <BubbleContent>Aligned to the end of the thread.</BubbleContent>
          </Bubble>
        </BubbleGroup>
      </VariantRow>
      <VariantRow title="With reactions">
        <Bubble className="relative">
          <BubbleContent>Shipped the new badge variants.</BubbleContent>
          <BubbleReactions>👍 3</BubbleReactions>
        </Bubble>
      </VariantRow>
      <VariantRow title="In context">
        <BubbleGroup className="w-full max-w-md gap-2">
          <Bubble variant="muted" align="start">
            <BubbleContent>Can you push the `badge` token update to the registry?</BubbleContent>
          </Bubble>
          <Bubble align="end">
            <BubbleContent>Done — pushed to the `tokens/badge` branch.</BubbleContent>
          </Bubble>
        </BubbleGroup>
      </VariantRow>
    </VariantGrid>
  );
}
