import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

export default function HeaderSection7() {
  return (
    <div className="bg-background flex items-center gap-4 border-b px-6 py-3">
      <span className="text-lg font-semibold tracking-tight">Palette</span>
      <InputGroup className="mx-auto hidden w-full max-w-sm sm:flex">
        <InputGroupAddon>
          <Search size={16} strokeWidth={1.75} />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search tokens, components, docs..." />
      </InputGroup>
      <Button size="sm">Start free</Button>
    </div>
  );
}
