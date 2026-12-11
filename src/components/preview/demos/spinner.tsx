import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function SpinnerDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Sizes">
        <Spinner className="size-4" />
        <Spinner className="size-6" />
        <Spinner className="size-8" />
      </VariantRow>
      <VariantRow title="In a button">
        <Button disabled>
          <Spinner />
          Exporting
        </Button>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex w-56 items-center gap-2 rounded-lg border p-3 text-sm text-muted-foreground">
          <Spinner />
          Generating variants...
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
