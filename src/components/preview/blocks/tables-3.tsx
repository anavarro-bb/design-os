import { ArrowDown, ArrowUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const ROWS = [
  { name: "Registry installs", value: "9,340", delta: "+12.4%", up: true },
  { name: "Components adopted", value: "48/62", delta: "+3", up: true },
  { name: "Lint violations", value: "142", delta: "-18.0%", up: false },
  { name: "Tokens overridden", value: "19/40", delta: "+2", up: true },
];

export default function Tables3() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Metric</TableHead>
              <TableHead className="text-right">Value</TableHead>
              <TableHead className="text-right">Change</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ROWS.map((r) => (
              <TableRow key={r.name}>
                <TableCell className="font-medium">{r.name}</TableCell>
                <TableCell className="text-right">{r.value}</TableCell>
                <TableCell className="text-right">
                  <Badge
                    variant="secondary"
                    className={r.up ? "text-primary" : "text-destructive"}
                  >
                    {r.up ? <ArrowUp size={12} strokeWidth={2} /> : <ArrowDown size={12} strokeWidth={2} />}
                    {r.delta}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
