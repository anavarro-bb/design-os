import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

export default function Button6() {
  return (
    <div className="flex flex-wrap items-center gap-4 px-6 py-10">
      <ButtonGroup>
        <Button variant="outline" size="icon" aria-label="Align left">
          <AlignLeft size={16} strokeWidth={1.75} />
        </Button>
        <Button variant="outline" size="icon" aria-label="Align center">
          <AlignCenter size={16} strokeWidth={1.75} />
        </Button>
        <Button variant="outline" size="icon" aria-label="Align right">
          <AlignRight size={16} strokeWidth={1.75} />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">Day</Button>
        <Button variant="outline">Week</Button>
        <Button variant="outline">Month</Button>
      </ButtonGroup>
    </div>
  );
}
