import { Blocks, ChevronRight, EyeOff, LayoutGrid, Palette } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Item, ItemActions, ItemContent, ItemDescription, ItemFooter, ItemGroup, ItemHeader,
  ItemMedia, ItemSeparator, ItemTitle,
} from "@/components/ui/item";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function ItemDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Variants">
        <Item variant="default" className="max-w-sm">
          <ItemContent>
            <ItemTitle>Default</ItemTitle>
            <ItemDescription>No border, transparent background.</ItemDescription>
          </ItemContent>
        </Item>
        <Item variant="outline" className="max-w-sm">
          <ItemContent>
            <ItemTitle>Outline</ItemTitle>
            <ItemDescription>Bordered, sits on its own.</ItemDescription>
          </ItemContent>
        </Item>
        <Item variant="muted" className="max-w-sm">
          <ItemContent>
            <ItemTitle>Muted</ItemTitle>
            <ItemDescription>Filled background for secondary rows.</ItemDescription>
          </ItemContent>
        </Item>
      </VariantRow>
      <VariantRow title="Sizes">
        <Item size="default" variant="outline" className="max-w-xs">
          <ItemContent>
            <ItemTitle>Default</ItemTitle>
          </ItemContent>
        </Item>
        <Item size="sm" variant="outline" className="max-w-xs">
          <ItemContent>
            <ItemTitle>Small</ItemTitle>
          </ItemContent>
        </Item>
        <Item size="xs" variant="outline" className="max-w-xs">
          <ItemContent>
            <ItemTitle>Extra small</ItemTitle>
          </ItemContent>
        </Item>
      </VariantRow>
      <VariantRow title="Media variant">
        <Item variant="outline" className="max-w-xs">
          <ItemMedia variant="icon">
            <Palette className="size-4" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Icon media</ItemTitle>
          </ItemContent>
        </Item>
        <Item variant="outline" className="max-w-xs">
          <ItemMedia variant="image">
            <div className="size-full bg-gradient-to-br from-indigo-500 to-violet-600" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Image media</ItemTitle>
          </ItemContent>
        </Item>
      </VariantRow>
      <VariantRow title="With header and footer">
        <Item variant="outline" className="max-w-sm">
          <ItemHeader>
            <ItemTitle>Spacing scale</ItemTitle>
            <Badge variant="secondary">Draft</Badge>
          </ItemHeader>
          <ItemContent>
            <ItemDescription>8 steps, 4px base unit.</ItemDescription>
          </ItemContent>
          <ItemFooter>
            <Button size="sm" variant="outline">
              Preview
            </Button>
            <Button size="sm">Publish</Button>
          </ItemFooter>
        </Item>
      </VariantRow>
      <VariantRow title="In context">
        <ItemGroup className="w-full max-w-md">
          <Item>
            <ItemMedia variant="icon">
              <Blocks className="size-4" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Button</ItemTitle>
              <ItemDescription>6 variants, 4 sizes</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="ghost" size="icon" aria-label="Open">
                <ChevronRight className="size-4" />
              </Button>
            </ItemActions>
          </Item>
          <ItemSeparator />
          <Item>
            <ItemMedia variant="icon">
              <LayoutGrid className="size-4" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Card</ItemTitle>
              <ItemDescription>Header, content, footer</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Badge variant="outline">New</Badge>
            </ItemActions>
          </Item>
          <ItemSeparator />
          <Item variant="muted">
            <ItemMedia variant="icon">
              <EyeOff className="size-4" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Onboarding modal</ItemTitle>
              <ItemDescription>Hidden. Pick another flow to show it.</ItemDescription>
            </ItemContent>
          </Item>
        </ItemGroup>
      </VariantRow>
    </VariantGrid>
  );
}
