import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const BRANDS = ["Orbital", "Driftwork", "Fathom", "Lodge"];
const SIZES = ["S", "M", "L", "XL"];

export default function ProductListFilters1() {
  return (
    <div className="px-6 py-10">
      <aside className="max-w-[220px]">
        <h3 className="text-sm font-medium">Brand</h3>
        <div className="mt-3 space-y-2.5">
          {BRANDS.map((b, i) => (
            <div key={b} className="flex items-center gap-2">
              <Checkbox id={`plf1-brand-${b}`} defaultChecked={i === 0} />
              <Label htmlFor={`plf1-brand-${b}`}>{b}</Label>
            </div>
          ))}
        </div>
        <Separator className="my-4" />
        <h3 className="text-sm font-medium">Size</h3>
        <div className="mt-3 space-y-2.5">
          {SIZES.map((s) => (
            <div key={s} className="flex items-center gap-2">
              <Checkbox id={`plf1-size-${s}`} />
              <Label htmlFor={`plf1-size-${s}`}>{s}</Label>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
