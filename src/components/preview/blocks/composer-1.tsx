import { ArrowUp, Paperclip } from "lucide-react";
import {
  InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea,
} from "@/components/ui/input-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Composer1() {
  return (
    <div className="px-6 py-10">
      <InputGroup className="mx-auto h-auto max-w-lg flex-col items-stretch p-1">
        <InputGroupTextarea placeholder="Ask the design agent to change a token, component or page..." className="min-h-16" />
        <InputGroupAddon align="block-end" className="justify-between">
          <Select defaultValue="nova">
            <SelectTrigger size="sm" className="h-7 border-none bg-transparent px-1.5 shadow-none">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="nova">Nova</SelectItem>
              <SelectItem value="classic">Classic</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-1">
            <InputGroupButton size="icon-xs" variant="ghost" aria-label="Attach file">
              <Paperclip />
            </InputGroupButton>
            <InputGroupButton size="icon-xs" aria-label="Send">
              <ArrowUp />
            </InputGroupButton>
          </div>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
