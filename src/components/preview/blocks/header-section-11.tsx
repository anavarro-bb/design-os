import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function HeaderSection11() {
  return (
    <div className="bg-background border-b px-6 py-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Component library</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Every primitive, pre-wired to your tokens
          </p>
        </div>
        <Button size="sm">New component</Button>
      </div>
      <Tabs defaultValue="all" className="mt-5">
        <TabsList variant="line">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="published">Published</TabsTrigger>
          <TabsTrigger value="draft">Drafts</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
