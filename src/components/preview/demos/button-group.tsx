import { ChevronDown, Italic, Redo2, Underline, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/ui/button-group";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function ButtonGroupDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Segmented">
        <ButtonGroup>
          <Button variant="outline">Light</Button>
          <Button variant="outline">Dark</Button>
          <Button variant="outline">System</Button>
        </ButtonGroup>
      </VariantRow>
      <VariantRow title="With separator and text">
        <ButtonGroup>
          <ButtonGroupText>Scale</ButtonGroupText>
          <ButtonGroupSeparator />
          <Button variant="outline">50%</Button>
          <Button variant="outline">100%</Button>
          <Button variant="outline">200%</Button>
        </ButtonGroup>
      </VariantRow>
      <VariantRow title="Horizontal">
        <ButtonGroup orientation="horizontal">
          <Button variant="outline" size="sm">Day</Button>
          <Button variant="outline" size="sm">Week</Button>
          <Button variant="outline" size="sm">Month</Button>
        </ButtonGroup>
      </VariantRow>
      <VariantRow title="Vertical">
        <ButtonGroup orientation="vertical">
          <Button variant="outline">Align top</Button>
          <Button variant="outline">Align center</Button>
          <Button variant="outline">Align bottom</Button>
        </ButtonGroup>
      </VariantRow>
      <VariantRow title="In context">
        <ButtonGroup>
          <Button variant="outline" size="icon" aria-label="Undo">
            <Undo2 />
          </Button>
          <Button variant="outline" size="icon" aria-label="Redo">
            <Redo2 />
          </Button>
          <ButtonGroupSeparator />
          <Button variant="outline" size="icon" aria-label="Italic">
            <Italic />
          </Button>
          <Button variant="outline" size="icon" aria-label="Underline">
            <Underline />
          </Button>
          <ButtonGroupSeparator />
          <Button variant="outline">
            Nova
            <ChevronDown />
          </Button>
        </ButtonGroup>
      </VariantRow>
    </VariantGrid>
  );
}
