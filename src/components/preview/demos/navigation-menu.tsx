import {
  NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink,
  NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function NavigationMenuDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Default">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Foundations</NavigationMenuTrigger>
              <NavigationMenuContent className="w-64 p-2">
                <NavigationMenuLink href="#">Color</NavigationMenuLink>
                <NavigationMenuLink href="#">Typography</NavigationMenuLink>
                <NavigationMenuLink href="#">Radius</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Components</NavigationMenuTrigger>
              <NavigationMenuContent className="w-64 p-2">
                <NavigationMenuLink href="#">All components</NavigationMenuLink>
                <NavigationMenuLink href="#">ProBlocks</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </VariantRow>
      <VariantRow title="Direct links">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
                Overview
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
                Changelog
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex w-full max-w-lg items-center justify-between rounded-lg border px-3 py-2">
          <span className="text-sm font-medium">Acme</span>
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Docs</NavigationMenuTrigger>
                <NavigationMenuContent className="w-56 p-2">
                  <NavigationMenuLink href="#">Getting started</NavigationMenuLink>
                  <NavigationMenuLink href="#">Theming</NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
                  Pricing
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
