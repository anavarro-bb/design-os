import { ChevronRight } from "lucide-react";

const POSTS = [
  { title: "Why we deprecated the legacy grid", date: "Nov 22" },
  { title: "Notes on the icon audit", date: "Nov 17" },
  { title: "A faster way to preview blocks", date: "Nov 9" },
  { title: "Retiring the v1 color tokens", date: "Nov 2" },
  { title: "On keeping components under 70 lines", date: "Oct 26" },
];

export default function BlogSection7() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-xl">
        <h2 className="text-3xl font-semibold tracking-tight">All posts</h2>
        <div className="mt-8 flex flex-col">
          {POSTS.map((post) => (
            <a key={post.title} href="#" className="group flex items-center justify-between gap-4 border-b py-3 first:pt-0 last:border-0">
              <span className="font-medium group-hover:underline">{post.title}</span>
              <span className="text-muted-foreground flex shrink-0 items-center gap-1 text-xs">
                {post.date}
                <ChevronRight size={14} strokeWidth={1.75} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
