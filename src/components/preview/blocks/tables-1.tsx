import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const ROWS = [
  { name: "Button", category: "Primitive", status: "Stable", usage: "1,204" },
  { name: "Data table", category: "Composite", status: "Stable", usage: "318" },
  { name: "Command palette", category: "Composite", status: "Beta", usage: "92" },
  { name: "Trace viewer", category: "Primitive", status: "Beta", usage: "41" },
];

export default function Tables1() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Component</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Usage</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ROWS.map((r) => (
              <TableRow key={r.name}>
                <TableCell className="font-medium">{r.name}</TableCell>
                <TableCell className="text-muted-foreground">{r.category}</TableCell>
                <TableCell>
                  <Badge variant={r.status === "Stable" ? "default" : "secondary"}>{r.status}</Badge>
                </TableCell>
                <TableCell className="text-right">{r.usage}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
