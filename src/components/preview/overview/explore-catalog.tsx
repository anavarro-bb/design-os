import { LibraryBig } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

export function ExploreCatalog() {
  return (
    <Card>
      <CardContent className="pt-6">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <LibraryBig size={20} strokeWidth={1.75} />
            </EmptyMedia>
            <EmptyTitle>Explore Catalog</EmptyTitle>
            <EmptyDescription>
              Check your ISRC codes, metadata, and visual assets before going live.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline">View Catalog</Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  );
}
