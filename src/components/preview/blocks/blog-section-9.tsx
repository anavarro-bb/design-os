import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";

const POSTS = [
  { tag: "Guide", title: "Setting up the registry CLI in a monorepo", excerpt: "A walkthrough for teams publishing more than one design system." },
  { tag: "Update", title: "Chart primitives now support streaming data", excerpt: "Live-updating series without re-mounting the canvas." },
  { tag: "Opinion", title: "Stop naming colors after the brand", excerpt: "Semantic tokens survive a rebrand; brand names do not." },
];

export default function BlogSection9() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto flex max-w-3xl flex-col gap-10">
        <h2 className="text-3xl font-semibold tracking-tight">Reading list</h2>
        {POSTS.map((post) => (
          <article key={post.title} className="flex flex-col gap-4 sm:flex-row sm:gap-6">
            <AspectRatio ratio={4 / 3} className="bg-muted text-muted-foreground flex w-full shrink-0 items-center justify-center rounded-lg border sm:w-40">
              <span className="text-xs">Cover</span>
            </AspectRatio>
            <div className="flex flex-col gap-1.5">
              <Badge variant="outline" className="w-fit">{post.tag}</Badge>
              <h3 className="font-medium">{post.title}</h3>
              <p className="text-muted-foreground text-sm">{post.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
