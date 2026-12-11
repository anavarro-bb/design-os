import { Check, Minus } from "lucide-react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const PLANS = [
  { name: "Studio Desk", price: "$420.00" },
  { name: "Studio Desk Pro", price: "$640.00" },
];

const ROWS = [
  { feature: "Solid oak top", values: [true, true] },
  { feature: "Cable management tray", values: [false, true] },
  { feature: "Height adjustable", values: [false, true] },
  { feature: "5-year warranty", values: [true, true] },
];

export default function ProductListSection8() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Compare</TableHead>
              {PLANS.map((p) => (
                <TableHead key={p.name} className="text-center">
                  <p className="font-medium text-foreground">{p.name}</p>
                  <p className="font-normal text-muted-foreground">{p.price}</p>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {ROWS.map((row) => (
              <TableRow key={row.feature}>
                <TableCell className="text-muted-foreground">{row.feature}</TableCell>
                {row.values.map((v, i) => (
                  <TableCell key={i} className="text-center">
                    {v ? (
                      <Check size={16} className="mx-auto text-primary" />
                    ) : (
                      <Minus size={16} className="mx-auto text-muted-foreground" />
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
