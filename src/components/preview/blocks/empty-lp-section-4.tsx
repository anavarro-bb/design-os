import { FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

export default function EmptyLpSection4() {
  return (
    <div className="px-6 py-20">
      <Empty className="mx-auto max-w-lg border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FolderOpen size={18} strokeWidth={1.75} />
          </EmptyMedia>
          <EmptyTitle>No case studies yet</EmptyTitle>
          <EmptyDescription>We publish a new one every quarter. Browse the registry or get notified.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex gap-2">
            <Button size="sm">Browse registry</Button>
            <Button variant="outline" size="sm">Get notified</Button>
          </div>
        </EmptyContent>
      </Empty>
    </div>
  );
}
