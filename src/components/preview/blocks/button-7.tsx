import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group";

export default function Button7() {
  return (
    <div className="px-6 py-10">
      <ButtonGroup>
        <Button>Deploy</Button>
        <ButtonGroupSeparator />
        <Button size="icon" aria-label="More deploy options">
          <ChevronDown size={16} strokeWidth={1.75} />
        </Button>
      </ButtonGroup>
    </div>
  );
}
