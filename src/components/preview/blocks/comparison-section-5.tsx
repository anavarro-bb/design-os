import { Check, X } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const ROWS = [
  { label: "Setup time", us: "Minutes", them: "Weeks" },
  { label: "Design-dev parity", us: true, them: false },
  { label: "Accessible primitives", us: true, them: false },
  { label: "Maintenance burden", us: "Low", them: "High" },
];

export default function ComparisonSection5() {
  return (
    <div className="px-6 py-14">
      <h2 className="text-center text-3xl font-semibold tracking-tight">How we stack up</h2>
      <div className="mx-auto mt-8 max-w-2xl">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-44" />
              <TableHead className="text-center">This registry</TableHead>
              <TableHead className="text-muted-foreground text-center">Building it yourself</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ROWS.map((row) => (
              <TableRow key={row.label}>
                <TableCell className="font-medium">{row.label}</TableCell>
                <TableCell className="text-center">
                  {typeof row.us === "boolean" ? <Check size={16} strokeWidth={2} className="text-primary mx-auto" /> : row.us}
                </TableCell>
                <TableCell className="text-muted-foreground text-center">
                  {typeof row.them === "boolean" ? <X size={16} strokeWidth={2} className="mx-auto" /> : row.them}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
