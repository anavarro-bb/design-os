import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function KbdDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Single keys">
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
        <Kbd>Esc</Kbd>
        <Kbd>Tab</Kbd>
        <Kbd>↵</Kbd>
      </VariantRow>
      <VariantRow title="Combinations">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>⇧</Kbd>
          <Kbd>E</Kbd>
        </KbdGroup>
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>B</Kbd>
        </KbdGroup>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-64 space-y-1 rounded-lg border p-1 text-sm">
          <div className="flex items-center justify-between rounded-md px-2 py-1.5">
            <span>Export registry</span>
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>E</Kbd>
            </KbdGroup>
          </div>
          <div className="flex items-center justify-between rounded-md px-2 py-1.5">
            <span>Open command palette</span>
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </div>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
