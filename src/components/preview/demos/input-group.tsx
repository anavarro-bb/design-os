import { Copy, Search, X } from "lucide-react";
import { Kbd } from "@/components/ui/kbd";
import {
  InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function InputGroupDemo() {
  return (
    <VariantGrid>
      <VariantRow title="With icon">
        <InputGroup className="w-72">
          <InputGroupAddon>
            <Search className="size-4" />
          </InputGroupAddon>
          <InputGroupInput placeholder="Filter tokens" />
        </InputGroup>
      </VariantRow>
      <VariantRow title="With text and action">
        <InputGroup className="w-56">
          <InputGroupAddon>
            <InputGroupText>rem</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput defaultValue="0.625" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton>Reset</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup className="w-56">
          <InputGroupInput defaultValue="acme-ds" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label="Clear">
              <X />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </VariantRow>
      <VariantRow title="Block addon">
        <InputGroup className="w-80">
          <InputGroupTextarea placeholder="Describe this component's usage..." rows={2} />
          <InputGroupAddon align="block-end" className="border-t">
            <InputGroupText className="ml-auto text-xs">214 / 280</InputGroupText>
            <InputGroupButton size="icon-xs" aria-label="Copy">
              <Copy />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </VariantRow>
      <VariantRow title="Addon alignment">
        <InputGroup className="w-64">
          <InputGroupAddon align="inline-start">
            <Search className="size-4" />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search components" />
        </InputGroup>
        <InputGroup className="w-80">
          <InputGroupAddon align="block-start" className="border-b">
            <InputGroupText>Snippet</InputGroupText>
          </InputGroupAddon>
          <InputGroupTextarea placeholder="Paste a class list to lint..." rows={2} />
        </InputGroup>
      </VariantRow>
      <VariantRow title="States">
        <InputGroup className="w-56" aria-disabled>
          <InputGroupAddon>
            <Search className="size-4" />
          </InputGroupAddon>
          <InputGroupInput placeholder="Disabled" disabled />
        </InputGroup>
        <InputGroup className="w-56">
          <InputGroupInput placeholder="Invalid" aria-invalid />
          <InputGroupAddon align="inline-end">
            <InputGroupText>required</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </VariantRow>
      <VariantRow title="In context">
        <InputGroup className="w-80">
          <InputGroupAddon>
            <Search className="size-4" />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search components and tokens" />
          <InputGroupAddon align="inline-end">
            <Kbd>⌘K</Kbd>
          </InputGroupAddon>
        </InputGroup>
      </VariantRow>
    </VariantGrid>
  );
}
