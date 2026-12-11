import { Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

export default function Empty1() {
  return (
    <div className="px-6 py-10">
      <Empty className="mx-auto max-w-md border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Inbox size={18} strokeWidth={1.75} />
          </EmptyMedia>
          <EmptyTitle>No components yet</EmptyTitle>
          <EmptyDescription>Add your first component to start building this system.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="sm">Add component</Button>
        </EmptyContent>
      </Empty>
    </div>
  );
}
