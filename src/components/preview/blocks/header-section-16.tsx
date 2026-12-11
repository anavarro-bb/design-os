import { ChevronRight, Search } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

export default function HeaderSection16() {
  return (
    <div className="bg-background flex items-center gap-4 border-b px-6 py-3">
      <span className="text-lg font-semibold tracking-tight">Docs</span>
      <Breadcrumb className="hidden sm:block">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Guides</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight size={14} strokeWidth={1.75} />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>Registry export</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <InputGroup className="ml-auto h-8 max-w-56">
        <InputGroupAddon>
          <Search size={14} strokeWidth={1.75} />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search docs" />
      </InputGroup>
    </div>
  );
}
