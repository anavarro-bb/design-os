import { Heart, Share2 } from "lucide-react";
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";

export default function ProductHeader5() {
  return (
    <div className="bg-background px-6 py-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Furniture</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Ridge Coffee Table</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Ridge Coffee Table</h1>
          <p className="mt-1 text-xl font-semibold">$420.00</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" aria-label="Share">
            <Share2 size={16} strokeWidth={1.75} />
          </Button>
          <Button variant="outline" size="icon" aria-label="Save">
            <Heart size={16} strokeWidth={1.75} />
          </Button>
          <Button>Add to cart</Button>
        </div>
      </div>
    </div>
  );
}
