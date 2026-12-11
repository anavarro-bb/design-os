import { Download, Plus } from "lucide-react";
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";

export default function PageHeader3() {
  return (
    <div className="bg-background px-6 py-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Acme Systems</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>ProBlocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="mt-3 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">ProBlocks</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Pre-built sections, wired to your tokens and ready to drop in.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download size={14} strokeWidth={1.75} />
            Export
          </Button>
          <Button size="sm">
            <Plus size={14} strokeWidth={1.75} />
            New block
          </Button>
        </div>
      </div>
    </div>
  );
}
