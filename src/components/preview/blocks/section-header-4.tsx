import { Search } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

export default function SectionHeader4() {
  return (
    <div className="flex items-end justify-between gap-4 px-6 pt-6">
      <h2 className="text-lg font-semibold tracking-tight">Blocks</h2>
      <div className="flex gap-2">
        <InputGroup className="w-44">
          <InputGroupAddon>
            <Search size={14} strokeWidth={1.75} />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search blocks..." />
        </InputGroup>
        <NativeSelect defaultValue="all" className="h-8 w-32">
          <NativeSelectOption value="all">All categories</NativeSelectOption>
          <NativeSelectOption value="marketing">Marketing</NativeSelectOption>
          <NativeSelectOption value="app">Application</NativeSelectOption>
        </NativeSelect>
      </div>
    </div>
  );
}
