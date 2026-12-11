import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

export default function EmptyLpSection1() {
  return (
    <div className="px-6 py-20">
      <Empty className="mx-auto max-w-md border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Sparkles size={18} strokeWidth={1.75} />
          </EmptyMedia>
          <EmptyTitle>This page is coming soon</EmptyTitle>
          <EmptyDescription>We&apos;re still building this part of the registry. Check back shortly.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="sm">Notify me when ready</Button>
        </EmptyContent>
      </Empty>
    </div>
  );
}
