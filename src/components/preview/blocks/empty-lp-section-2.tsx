import { Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

export default function EmptyLpSection2() {
  return (
    <div className="px-6 py-20">
      <Empty className="mx-auto max-w-lg">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Hammer size={18} strokeWidth={1.75} />
          </EmptyMedia>
          <EmptyTitle>Under construction</EmptyTitle>
          <EmptyDescription>This landing page doesn&apos;t have content yet. It&apos;ll go live with the next release.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" size="sm">Back to home</Button>
        </EmptyContent>
      </Empty>
    </div>
  );
}
