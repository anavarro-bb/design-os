import { Button } from "@/components/ui/button";
import {
  NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink,
  NavigationMenuList, NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const PRODUCTS = ["Analytics", "Automations", "Integrations"];

export default function LpNavbar2() {
  return (
    <nav className="bg-background flex items-center gap-4 border-b px-6 py-3">
      <span className="text-base font-semibold tracking-tight">Northwind</span>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Product</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-48 gap-1">
                {PRODUCTS.map((p) => (
                  <li key={p}>
                    <NavigationMenuLink href="#">{p}</NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#" className="h-9 px-2.5 py-1.5 text-sm font-medium">
              Pricing
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Button size="sm" className="ml-auto">Get started</Button>
    </nav>
  );
}
