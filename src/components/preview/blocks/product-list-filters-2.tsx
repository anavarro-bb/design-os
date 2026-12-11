import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function ProductListFilters2() {
  return (
    <div className="px-6 py-10">
      <aside className="max-w-[220px]">
        <h3 className="text-sm font-medium">Price range</h3>
        <div className="mt-3 flex items-center gap-2">
          <Field>
            <FieldLabel htmlFor="plf2-min">Min</FieldLabel>
            <Input id="plf2-min" type="number" defaultValue={0} />
          </Field>
          <Field>
            <FieldLabel htmlFor="plf2-max">Max</FieldLabel>
            <Input id="plf2-max" type="number" defaultValue={500} />
          </Field>
        </div>
        <Button size="sm" variant="outline" className="mt-3 w-full">
          Apply
        </Button>
        <Separator className="my-4" />
        <p className="text-muted-foreground text-xs">142 products in this range</p>
      </aside>
    </div>
  );
}
