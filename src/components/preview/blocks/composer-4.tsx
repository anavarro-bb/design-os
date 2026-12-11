import { ArrowUp, Mic, Paperclip } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea } from "@/components/ui/input-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Composer4() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-lg">
        <InputGroup className="h-auto flex-col items-stretch gap-1 p-1.5">
          <InputGroupTextarea placeholder="Ask about this design system..." className="min-h-12" />
          <InputGroupAddon align="block-end" className="justify-between">
            <div className="flex items-center gap-1">
              <InputGroupButton size="icon-xs" variant="ghost" aria-label="Attach file">
                <Paperclip />
              </InputGroupButton>
              <InputGroupButton size="icon-xs" variant="ghost" aria-label="Voice input">
                <Mic />
              </InputGroupButton>
              <Select defaultValue="gpt">
                <SelectTrigger size="sm" className="h-6 border-none bg-transparent px-1.5 text-xs shadow-none">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gpt">Design model</SelectItem>
                  <SelectItem value="fast">Fast model</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground text-xs tabular-nums">142 / 2000</span>
              <InputGroupButton size="icon-xs" aria-label="Send">
                <ArrowUp />
              </InputGroupButton>
            </div>
          </InputGroupAddon>
        </InputGroup>
      </div>
    </div>
  );
}
