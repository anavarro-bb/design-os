import { Clock } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";

const FEATURED = { tag: "Deep dive", title: "Rebuilding the layout engine around container queries", read: "9 min read" };
const LIST = [
  { tag: "Product", title: "Shipping the dark mode token set", read: "5 min read" },
  { tag: "Team", title: "How we review 60 components a quarter", read: "4 min read" },
  { tag: "Release", title: "v2.4: motion primitives and new charts", read: "3 min read" },
];

export default function BlogSection2() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-semibold tracking-tight">Latest from the team</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <article className="flex flex-col gap-3">
            <AspectRatio ratio={16 / 10} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
              <span className="text-xs">Cover image</span>
            </AspectRatio>
            <Badge className="w-fit">{FEATURED.tag}</Badge>
            <h3 className="text-xl font-medium">{FEATURED.title}</h3>
            <div className="text-muted-foreground flex items-center gap-1.5 text-xs">
              <Clock size={13} strokeWidth={1.75} />
              {FEATURED.read}
            </div>
          </article>
          <div className="flex flex-col gap-5">
            {LIST.map((post) => (
              <article key={post.title} className="flex flex-col gap-1.5 border-b pb-5 last:border-0 last:pb-0">
                <Badge variant="outline" className="w-fit">{post.tag}</Badge>
                <h4 className="font-medium">{post.title}</h4>
                <div className="text-muted-foreground flex items-center gap-1.5 text-xs">
                  <Clock size={13} strokeWidth={1.75} />
                  {post.read}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
