import { BookOpen } from "lucide-react";
import {
  Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle,
} from "@/components/ui/item";

const BOOKS = [
  { name: "Designing Interfaces", author: "Jenifer Tidwell", price: "$34.00" },
  { name: "Refactoring UI", author: "Adam Wathan & Steve Schoger", price: "$29.00" },
  { name: "Don't Make Me Think", author: "Steve Krug", price: "$22.00" },
  { name: "The Design of Everyday Things", author: "Don Norman", price: "$19.00" },
];

export default function ProductListSection7() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-xl">
        <ItemGroup>
          {BOOKS.map((b) => (
            <Item key={b.name} size="sm">
              <ItemMedia variant="icon">
                <BookOpen size={16} className="text-muted-foreground" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{b.name}</ItemTitle>
                <ItemDescription>{b.author}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <span className="text-sm font-medium">{b.price}</span>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </div>
    </div>
  );
}
