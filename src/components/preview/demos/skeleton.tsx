import { Skeleton } from "@/components/ui/skeleton";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function SkeletonDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Text lines">
        <div className="w-72 space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </VariantRow>
      <VariantRow title="Card">
        <div className="flex w-72 items-center gap-3">
          <Skeleton className="size-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      </VariantRow>
      <VariantRow title="Shapes">
        <Skeleton className="h-16 w-24 rounded-lg" />
        <Skeleton className="size-12 rounded-full" />
        <Skeleton className="h-8 w-20 rounded-full" />
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-full max-w-md space-y-3 rounded-lg border p-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="size-8 rounded-md" />
              <div className="flex-1 space-y-1.5">
                <Skeleton className="h-3.5 w-1/3" />
                <Skeleton className="h-3 w-1/2" />
              </div>
              <Skeleton className="h-5 w-12 rounded-full" />
            </div>
          ))}
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
