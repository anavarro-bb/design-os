import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const PRODUCTS = [
  { name: "Aether Desk Lamp", material: "Brushed aluminum", wattage: "9W LED", price: "$89.00" },
  { name: "Walnut Cable Tray", material: "Solid walnut", wattage: "—", price: "$58.00" },
  { name: "Monitor Riser Shelf", material: "Powder-coated steel", wattage: "—", price: "$64.00" },
];

export default function ProductListSection2() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Material</TableHead>
              <TableHead>Wattage</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="w-10" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {PRODUCTS.map((p) => (
              <TableRow key={p.name}>
                <TableCell className="font-medium">{p.name}</TableCell>
                <TableCell className="text-muted-foreground">{p.material}</TableCell>
                <TableCell className="text-muted-foreground">{p.wattage}</TableCell>
                <TableCell className="text-right">{p.price}</TableCell>
                <TableCell>
                  <Button size="xs" variant="outline">
                    Add
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
