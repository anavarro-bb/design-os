import { Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const NAV = ["Dashboard", "Orders", "Products", "Customers", "Settings"];

export default function AppShell1() {
  return (
    <div className="bg-background">
      <header className="flex h-14 items-center gap-6 border-b px-4">
        <div className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md text-xs font-semibold">
          A
        </div>
        <nav className="flex items-center gap-4 text-sm">
          {NAV.map((item, i) => (
            <span
              key={item}
              className={i === 0 ? "font-medium" : "text-muted-foreground"}
            >
              {item}
              {item === "Orders" && (
                <Badge variant="secondary" className="ml-1.5">
                  2
                </Badge>
              )}
            </span>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Search">
            <Search size={16} strokeWidth={1.75} />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell size={16} strokeWidth={1.75} />
          </Button>
          <Avatar className="size-7">
            <AvatarFallback>AN</AvatarFallback>
          </Avatar>
        </div>
      </header>

      <div className="border-b px-6 py-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Projects</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Project alpha</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="mt-4 flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Project alpha</h1>
            <p className="text-muted-foreground mt-1 text-sm">
              Manage your project&apos;s details such as name, image, description and settings.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Share</Button>
            <Button variant="outline" size="sm">View</Button>
            <Button variant="outline" size="sm">Edit</Button>
            <Button size="sm">Publish</Button>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="text-muted-foreground bg-muted/40 grid h-28 place-items-center rounded-lg border border-dashed text-sm">
          Replace this div with your content
        </div>
      </div>
    </div>
  );
}
