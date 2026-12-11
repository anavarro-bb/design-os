import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const POSTS = [
  { title: "Composable layouts with container queries", date: "Nov 24" },
  { title: "Reviewing 200 pull requests of block work", date: "Nov 19" },
  { title: "A style guide for empty states", date: "Nov 14" },
  { title: "Icons: picking a single set and sticking to it", date: "Nov 9" },
];

export default function BlogSection8() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-semibold tracking-tight">Archive</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {POSTS.map((post) => (
            <article key={post.title} className="flex flex-col gap-3">
              <AspectRatio ratio={16 / 9} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
                <span className="text-xs">Cover image</span>
              </AspectRatio>
              <h3 className="font-medium">{post.title}</h3>
              <p className="text-muted-foreground text-xs">{post.date}</p>
            </article>
          ))}
        </div>
        <Pagination className="mt-10">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}
