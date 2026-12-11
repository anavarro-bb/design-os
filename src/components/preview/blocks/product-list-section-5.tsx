import { Coffee } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink,
  PaginationNext, PaginationPrevious,
} from "@/components/ui/pagination";

const PRODUCTS = [
  { name: "Porcelain Pour-Over Set", price: "$42.00" },
  { name: "Single-Origin Beans 340g", price: "$18.00" },
  { name: "Gooseneck Kettle", price: "$74.00" },
];

export default function ProductListSection5() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="grid gap-4 sm:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Card key={p.name}>
              <CardContent className="grid aspect-square place-items-center bg-muted/40">
                <Coffee size={26} className="text-muted-foreground" />
              </CardContent>
              <CardFooter className="justify-between border-t-0 bg-transparent p-3 pt-2">
                <span className="text-sm">{p.name}</span>
                <span className="text-sm text-muted-foreground">{p.price}</span>
              </CardFooter>
            </Card>
          ))}
        </div>
        <Pagination className="mt-6">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}
