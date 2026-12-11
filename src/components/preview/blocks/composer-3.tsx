import { ArrowUp } from "lucide-react";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";

export default function Composer3() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-lg space-y-2">
        <InputGroup>
          <InputGroupInput placeholder="Type / for commands or @ to mention a component" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label="Send">
              <ArrowUp />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <div className="text-muted-foreground flex flex-wrap items-center gap-3 px-1 text-xs">
          <span className="flex items-center gap-1.5">
            <Kbd>/</Kbd>
            Run a command
          </span>
          <span className="flex items-center gap-1.5">
            <Kbd>@</Kbd>
            Reference a component
          </span>
          <span className="flex items-center gap-1.5">
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>↵</Kbd>
            </KbdGroup>
            Send
          </span>
        </div>
      </div>
    </div>
  );
}
