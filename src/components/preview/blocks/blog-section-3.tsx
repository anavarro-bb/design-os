import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const POSTS = [
  { author: "Mara Lindqvist", initials: "ML", role: "Design systems lead", title: "A token naming scheme that survives a redesign", date: "Nov 18" },
  { author: "Theo Brandt", initials: "TB", role: "Frontend engineer", title: "Server components and the ProBlocks registry", date: "Nov 11" },
  { author: "Priya Shah", initials: "PS", role: "Product designer", title: "Auditing contrast across 62 components", date: "Nov 4" },
];

export default function BlogSection3() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Blog</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">Written by the people who build it</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
        {POSTS.map((post) => (
          <Card key={post.title}>
            <CardHeader>
              <div className="flex items-center gap-2.5">
                <Avatar size="sm">
                  <AvatarFallback>{post.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{post.author}</p>
                  <p className="text-muted-foreground text-xs">{post.role}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm font-medium">{post.title}</p>
              <p className="text-muted-foreground mt-2 text-xs">{post.date}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
