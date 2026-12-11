import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const PRODUCTS = ["Token studio", "Component library", "Registry export", "Theme presets"];

export default function HeaderSection4() {
  return (
    <div className="bg-background flex items-center gap-4 border-b px-6 py-3">
      <span className="text-lg font-semibold tracking-tight">Palette</span>
      <NavigationMenu className="hidden sm:flex">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Products</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-64 gap-1">
                {PRODUCTS.map((item) => (
                  <li key={item}>
                    <NavigationMenuLink href="#">{item}</NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#">Pricing</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Button size="sm" className="ml-auto">
        Start free
      </Button>
    </div>
  );
}
