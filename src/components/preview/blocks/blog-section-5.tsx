import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const POSTS = [
  { title: "The case for fewer, better primitives", date: "Nov 20" },
  { title: "Migrating 40 blocks to Base UI", date: "Nov 13" },
  { title: "A changelog for design decisions", date: "Nov 6" },
];

export default function BlogSection5() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight">Recent posts</h2>
        <div className="mt-8 flex flex-col gap-4">
          {POSTS.map((post) => (
            <div key={post.title} className="flex items-center justify-between gap-4 border-b pb-4 last:border-0">
              <p className="font-medium">{post.title}</p>
              <span className="text-muted-foreground text-xs">{post.date}</span>
            </div>
          ))}
        </div>
        <div className="bg-muted mt-10 flex flex-col items-center gap-3 rounded-xl border p-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 text-primary grid size-9 shrink-0 place-items-center rounded-lg">
              <Mail size={18} strokeWidth={1.75} />
            </div>
            <div>
              <p className="font-medium">Get new posts in your inbox</p>
              <p className="text-muted-foreground text-sm">One email a week, no fluff.</p>
            </div>
          </div>
          <div className="flex w-full gap-2 sm:w-auto">
            <Input type="email" placeholder="you@company.com" className="sm:w-56" />
            <Button>Subscribe</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
