import { Search } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

const NAV = ["Dashboard", "Orders", "Products", "Customers", "Settings"];

export default function AppShell3() {
  return (
    <div className="bg-background">
      <header className="flex h-14 items-center gap-6 border-b px-4">
        <div className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md text-xs font-semibold">
          A
        </div>
        <nav className="text-muted-foreground ml-auto flex items-center gap-4 text-sm">
          {NAV.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </nav>
        <Button size="sm" className="ml-4">Upgrade</Button>
        <Avatar className="size-7">
          <AvatarFallback>AN</AvatarFallback>
        </Avatar>
      </header>

      <div className="px-6 py-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Settings</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Profile details</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="mt-4 flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Profile details</h1>
            <p className="text-muted-foreground mt-1 text-sm">
              Manage your profile details such as name, image, description and settings.
            </p>
          </div>
          <InputGroup className="w-64">
            <InputGroupAddon>
              <Search size={16} strokeWidth={1.75} />
            </InputGroupAddon>
            <InputGroupInput placeholder="Search" />
          </InputGroup>
        </div>
      </div>
    </div>
  );
}
