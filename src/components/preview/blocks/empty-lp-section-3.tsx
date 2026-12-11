import { ImageOff } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Empty, EmptyContent, EmptyDescription, EmptyTitle } from "@/components/ui/empty";

export default function EmptyLpSection3() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-md">
        <AspectRatio ratio={16 / 10} className="bg-muted text-muted-foreground flex items-center justify-center rounded-xl border">
          <ImageOff size={24} strokeWidth={1.5} />
        </AspectRatio>
        <Empty className="mt-4 p-0">
          <EmptyContent className="gap-1">
            <EmptyTitle>No preview available</EmptyTitle>
            <EmptyDescription>This case study hasn&apos;t been published yet.</EmptyDescription>
          </EmptyContent>
        </Empty>
      </div>
    </div>
  );
}
