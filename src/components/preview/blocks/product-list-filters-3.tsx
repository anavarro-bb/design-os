import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

const ACTIVE = ["Lighting", "Under $200", "In stock"];

export default function ProductListFilters3() {
  return (
    <div className="px-6 py-6">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-2">
        {ACTIVE.map((f) => (
          <Badge key={f} variant="secondary" className="gap-1 pr-1.5">
            {f}
            <X size={12} strokeWidth={1.75} />
          </Badge>
        ))}
        <NativeSelect defaultValue="relevance" className="ml-auto" size="sm">
          <NativeSelectOption value="relevance">Sort: Relevance</NativeSelectOption>
          <NativeSelectOption value="price-asc">Price: low to high</NativeSelectOption>
          <NativeSelectOption value="price-desc">Price: high to low</NativeSelectOption>
        </NativeSelect>
      </div>
    </div>
  );
}
