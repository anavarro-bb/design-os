"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CATEGORIES = ["All", "Engineering", "Design", "Product"] as const;
const POSTS = [
  { category: "Engineering", title: "Streaming server components without waterfalls" },
  { category: "Design", title: "A grid system for bento layouts" },
  { category: "Product", title: "Why we versioned the registry" },
  { category: "Engineering", title: "Type-safe variants with CVA" },
];

export default function BlogSection4() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");
  const filtered = active === "All" ? POSTS : POSTS.filter((p) => p.category === active);

  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-semibold tracking-tight">Browse by topic</h2>
          <Tabs value={active} onValueChange={(v) => setActive(v as typeof active)}>
            <TabsList>
              {CATEGORIES.map((c) => (
                <TabsTrigger key={c} value={c}>{c}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
        <div className="mt-8 flex flex-col gap-4">
          {filtered.map((post) => (
            <div key={post.title} className="flex items-center justify-between gap-4 border-b pb-4 last:border-0 last:pb-0">
              <p className="font-medium">{post.title}</p>
              <Badge variant="outline">{post.category}</Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
