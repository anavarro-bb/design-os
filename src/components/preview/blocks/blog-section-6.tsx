import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const POSTS = [
  { title: "Building an accessible command palette", excerpt: "How we handled focus, typeahead and keyboard shortcuts in one primitive." },
  { title: "The anatomy of a design token", excerpt: "Color, radius and spacing as data, not scattered hex values." },
  { title: "Shipping dark mode without a rewrite", excerpt: "Swapping tokens at the root instead of duplicating components." },
];
const POPULAR = ["Token-first styling", "Composable primitives", "Registry CLI", "Accessibility checklist"];

export default function BlogSection6() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-[2fr_1fr]">
        <div className="flex flex-col gap-8">
          <h2 className="text-3xl font-semibold tracking-tight">Articles</h2>
          {POSTS.map((post) => (
            <article key={post.title} className="flex flex-col gap-1.5">
              <h3 className="font-medium">{post.title}</h3>
              <p className="text-muted-foreground text-sm">{post.excerpt}</p>
            </article>
          ))}
        </div>
        <aside className="flex flex-col gap-4">
          <p className="text-sm font-medium">Popular topics</p>
          <Separator />
          <ul className="flex flex-col gap-3">
            {POPULAR.map((topic) => (
              <li key={topic}>
                <Badge variant="secondary">{topic}</Badge>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
