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

export default function HeroSection12() {
  return (
    <div className="px-6 py-20 text-center">
      <Breadcrumb className="flex justify-center">
        <BreadcrumbList className="justify-center">
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Changelog</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight size={14} strokeWidth={1.75} />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>v2.4 — Registry export</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <h1 className="mx-auto mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-balance">
        Export any theme as an installable registry
      </h1>
      <p className="text-muted-foreground mx-auto mt-4 max-w-lg text-pretty">
        The latest release turns every saved theme into a `shadcn add` command your team can run
        directly.
      </p>
      <Button className="mt-7">Read the release notes</Button>
    </div>
  );
}
