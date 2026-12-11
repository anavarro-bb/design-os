import { Copy, Redo2, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

export default function Button10() {
  return (
    <div className="bg-background flex items-center gap-2 border-b px-4 py-2">
      <ButtonGroup>
        <Button variant="outline" size="icon-sm" aria-label="Undo">
          <Undo2 size={14} strokeWidth={1.75} />
        </Button>
        <Button variant="outline" size="icon-sm" aria-label="Redo">
          <Redo2 size={14} strokeWidth={1.75} />
        </Button>
        <ButtonGroupSeparator />
        <Button variant="outline" size="icon-sm" aria-label="Copy">
          <Copy size={14} strokeWidth={1.75} />
        </Button>
      </ButtonGroup>
      <KbdGroup className="ml-auto">
        <Kbd>Ctrl</Kbd>
        <Kbd>Z</Kbd>
      </KbdGroup>
    </div>
  );
}
