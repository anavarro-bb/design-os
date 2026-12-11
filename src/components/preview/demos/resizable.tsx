import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { VariantGrid, VariantRow } from "../variant-grid";

/** The group writes height:100% inline, so the size has to come from a parent. */
export default function ResizableDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Horizontal">
        <div className="h-48 w-full max-w-lg overflow-hidden rounded-lg border">
          <ResizablePanelGroup orientation="horizontal">
            <ResizablePanel id="left" defaultSize="30%" minSize="15%">
              <div className="flex h-full items-center justify-center text-sm">Nav</div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel id="right" defaultSize="70%">
              <div className="flex h-full items-center justify-center text-sm">Canvas</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </VariantRow>
      <VariantRow title="Vertical">
        <div className="h-56 w-full max-w-lg overflow-hidden rounded-lg border">
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel id="top" defaultSize="60%" minSize="20%">
              <div className="flex h-full items-center justify-center text-sm">Canvas</div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel id="bottom" defaultSize="40%">
              <div className="flex h-full items-center justify-center text-sm">Layers</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </VariantRow>
      <VariantRow title="Three panels">
        <div className="h-48 w-full max-w-lg overflow-hidden rounded-lg border">
          <ResizablePanelGroup orientation="horizontal">
            <ResizablePanel id="layers" defaultSize="22%" minSize="15%">
              <div className="flex h-full items-center justify-center text-sm">Layers</div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel id="canvas" defaultSize="56%">
              <div className="flex h-full items-center justify-center text-sm">Canvas</div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel id="inspector" defaultSize="22%" minSize="15%">
              <div className="flex h-full items-center justify-center text-sm">Inspector</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
