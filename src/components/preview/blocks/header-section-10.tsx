import { ChevronRight } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";

export default function HeaderSection10() {
  return (
    <div className="bg-background flex flex-wrap items-center justify-between gap-4 border-b px-6 py-5">
      <div>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Registries</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <ChevronRight size={14} strokeWidth={1.75} />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>Design tokens</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="mt-1.5 text-2xl font-semibold tracking-tight">Design tokens</h1>
        <p className="text-muted-foreground mt-1 text-sm">48 tokens across 3 themes</p>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" size="sm">Export</Button>
        <Button size="sm">New token</Button>
      </div>
    </div>
  );
}
