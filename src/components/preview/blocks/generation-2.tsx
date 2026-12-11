import { Spinner } from "@/components/ui/spinner";
import { Progress } from "@/components/ui/progress";

export default function Generation2() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto flex max-w-sm flex-col items-center gap-4 rounded-xl border p-8 text-center">
        <Spinner className="size-6" />
        <div>
          <p className="text-sm font-medium">Rendering variant 2 of 4</p>
          <p className="text-muted-foreground mt-1 text-xs">Applying your palette to the component previews.</p>
        </div>
        <Progress value={45} className="w-full" />
      </div>
    </div>
  );
}
