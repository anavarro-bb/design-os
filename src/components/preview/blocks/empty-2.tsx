import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

export default function Empty2() {
  return (
    <div className="px-6 py-10">
      <Empty className="mx-auto max-w-md">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <SearchX size={18} strokeWidth={1.75} />
          </EmptyMedia>
          <EmptyTitle>No results for &ldquo;gradient border&rdquo;</EmptyTitle>
          <EmptyDescription>Try a different search term or clear your filters.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" size="sm">Clear filters</Button>
        </EmptyContent>
      </Empty>
    </div>
  );
}
