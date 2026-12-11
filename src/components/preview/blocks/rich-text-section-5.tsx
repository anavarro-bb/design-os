import { AspectRatio } from "@/components/ui/aspect-ratio";

export default function RichTextSection5() {
  return (
    <div className="px-6 py-14">
      <article className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">Reading the card anatomy</h1>
        <div className="mt-8 flex flex-col gap-4 text-sm leading-relaxed">
          <p>
            Every card in the registry shares the same anatomy: a header for identity, content for the message,
            and an optional footer for actions. The diagram below marks each region.
          </p>
          <figure>
            <AspectRatio ratio={16 / 9} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
              <span className="text-xs">Card anatomy diagram</span>
            </AspectRatio>
            <figcaption className="text-muted-foreground mt-2 text-xs">
              Figure 1 — header, content and footer regions of the base Card primitive.
            </figcaption>
          </figure>
          <p>
            Once you can name each region, composing a new card variant is a matter of swapping what goes inside
            each slot, not inventing new markup.
          </p>
        </div>
      </article>
    </div>
  );
}
