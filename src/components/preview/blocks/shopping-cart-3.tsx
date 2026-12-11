import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle,
} from "@/components/ui/empty";

export default function ShoppingCart3() {
  return (
    <div className="px-6 py-10">
      <Empty className="mx-auto max-w-sm border border-dashed">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <ShoppingCart size={16} />
          </EmptyMedia>
          <EmptyTitle>Your cart is empty</EmptyTitle>
          <EmptyDescription>
            Items you add will show up here. Browse the catalog to find something you like.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button>Browse products</Button>
        </EmptyContent>
      </Empty>
    </div>
  );
}
