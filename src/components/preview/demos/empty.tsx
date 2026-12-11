import { Blocks, PackageSearch, Palette, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle,
} from "@/components/ui/empty";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function EmptyDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Media variant">
        <Empty className="w-full max-w-sm">
          <EmptyHeader>
            <EmptyMedia variant="default">
              <Blocks className="size-8 text-muted-foreground" />
            </EmptyMedia>
            <EmptyTitle>No custom components yet</EmptyTitle>
            <EmptyDescription>Ask the agent for a component shadcn does not ship.</EmptyDescription>
          </EmptyHeader>
        </Empty>
        <Empty className="w-full max-w-sm">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <PackageSearch className="size-4" />
            </EmptyMedia>
            <EmptyTitle>No registries connected</EmptyTitle>
            <EmptyDescription>Connect a registry to pull in its components and tokens.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </VariantRow>
      <VariantRow title="Content actions">
        <Empty className="w-full max-w-sm">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Palette className="size-4" />
            </EmptyMedia>
            <EmptyTitle>No styles saved</EmptyTitle>
            <EmptyDescription>Save a style to reuse its tokens across projects.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm">
              <Plus /> New style
            </Button>
          </EmptyContent>
        </Empty>
        <Empty className="w-full max-w-sm">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Blocks className="size-4" />
            </EmptyMedia>
            <EmptyTitle>No variants defined</EmptyTitle>
            <EmptyDescription>
              Read the <a href="#">variant guide</a> or add one manually.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <div className="flex gap-2">
              <Button size="sm" variant="outline">Import</Button>
              <Button size="sm">Add variant</Button>
            </div>
          </EmptyContent>
        </Empty>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-full max-w-md rounded-xl border">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <span className="text-sm font-medium">Component registry</span>
            <Button size="sm" variant="ghost">
              <Plus /> Add
            </Button>
          </div>
          <Empty className="rounded-none border-0 py-10">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Blocks className="size-4" />
              </EmptyMedia>
              <EmptyTitle>Registry is empty</EmptyTitle>
              <EmptyDescription>Components you publish from this project will show up here.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button size="sm">Publish first component</Button>
            </EmptyContent>
          </Empty>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
