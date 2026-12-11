import { KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

export default function EmptySection3() {
  return (
    <div className="px-6 py-10">
      <Empty className="mx-auto max-w-md border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <KeyRound size={18} strokeWidth={1.75} />
          </EmptyMedia>
          <EmptyTitle>No API keys yet</EmptyTitle>
          <EmptyDescription>Generate a key to start calling the registry from your app.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="sm">Generate key</Button>
        </EmptyContent>
      </Empty>
    </div>
  );
}
