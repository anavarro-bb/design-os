import { ArrowUpRight, Clock } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";

const POSTS = [
  { tag: "Engineering", title: "Designing a composable token layer", read: "6 min read" },
  { tag: "Design", title: "Why spacing scales beat magic numbers", read: "4 min read" },
  { tag: "Release", title: "What shipped in the November registry drop", read: "3 min read" },
];

export default function BlogSection1() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Blog</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">From the changelog</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-3">
        {POSTS.map((post) => (
          <article key={post.title} className="flex flex-col gap-3">
            <AspectRatio ratio={16 / 10} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
              <span className="text-xs">Cover image</span>
            </AspectRatio>
            <Badge variant="secondary" className="w-fit">{post.tag}</Badge>
            <h3 className="font-medium">{post.title}</h3>
            <div className="text-muted-foreground flex items-center gap-1.5 text-xs">
              <Clock size={13} strokeWidth={1.75} />
              {post.read}
              <ArrowUpRight size={13} strokeWidth={1.75} className="ml-auto" />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
