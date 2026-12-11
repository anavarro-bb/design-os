import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble";

export default function Chat2() {
  return (
    <div className="px-6 py-10">
      <BubbleGroup className="mx-auto max-w-md gap-2">
        <Bubble variant="muted" align="start">
          <BubbleContent>Can you push the new `badge` radius to the shared registry?</BubbleContent>
        </Bubble>
        <Bubble align="end" className="relative">
          <BubbleContent>Pushed to `tokens/badge-radius`. CI is running now.</BubbleContent>
          <BubbleReactions>👍 2</BubbleReactions>
        </Bubble>
        <Bubble variant="muted" align="start">
          <BubbleContent>Nice, that unblocks the pricing block.</BubbleContent>
        </Bubble>
        <Bubble variant="tinted" align="end">
          <BubbleContent>Merged. Registry version bumped to 1.4.0.</BubbleContent>
        </Bubble>
      </BubbleGroup>
    </div>
  );
}
