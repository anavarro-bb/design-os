import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const BLOCKS = [
  { name: "Hero section", category: "Marketing", status: "Published" },
  { name: "Pricing table", category: "Marketing", status: "Draft" },
  { name: "Settings form", category: "Application", status: "Published" },
];

export default function View3() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center justify-between gap-3">
          <InputGroup className="max-w-xs">
            <InputGroupAddon>
              <Search size={14} strokeWidth={1.75} />
            </InputGroupAddon>
            <InputGroupInput placeholder="Filter blocks..." />
          </InputGroup>
          <Button size="sm">New block</Button>
        </div>
        <div className="mt-3 overflow-hidden rounded-xl border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Block</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {BLOCKS.map((b) => (
                <TableRow key={b.name}>
                  <TableCell className="font-medium">{b.name}</TableCell>
                  <TableCell className="text-muted-foreground">{b.category}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={b.status === "Published" ? "secondary" : "outline"}>{b.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
