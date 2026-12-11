import { Compass } from "lucide-react";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

export default function EmptyLpSection5() {
  return (
    <div className="px-6 py-20">
      <Empty className="mx-auto max-w-lg rounded-xl border border-dashed">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Compass size={18} strokeWidth={1.75} />
          </EmptyMedia>
          <EmptyTitle>Nothing to show here yet</EmptyTitle>
          <EmptyDescription>This section is reserved for a future campaign landing page.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <p className="text-muted-foreground text-xs">Check the changelog for what&apos;s planned.</p>
        </EmptyContent>
      </Empty>
    </div>
  );
}
