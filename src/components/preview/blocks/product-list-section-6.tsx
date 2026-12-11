import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProductListSection6() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="aspect-square bg-muted/40 p-0">
              <Skeleton className="size-full rounded-none" />
            </CardContent>
            <CardFooter className="flex-col items-start gap-2 border-t-0 bg-transparent p-3 pt-2">
              <Skeleton className="h-3.5 w-3/4" />
              <Skeleton className="h-3.5 w-10" />
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
