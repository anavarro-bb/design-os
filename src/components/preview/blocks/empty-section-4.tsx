import { PartyPopper } from "lucide-react";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

export default function EmptySection4() {
  return (
    <div className="px-6 py-10">
      <Empty className="mx-auto max-w-md">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <PartyPopper size={18} strokeWidth={1.75} />
          </EmptyMedia>
          <EmptyTitle>All caught up</EmptyTitle>
          <EmptyDescription>No pending reviews. New component requests will show up here.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
}
