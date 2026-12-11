import { Check, Minus } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const FEATURES = [
  { label: "Components", free: true, pro: true, team: true },
  { label: "ProBlocks library", free: false, pro: true, team: true },
  { label: "Custom tokens", free: false, pro: true, team: true },
  { label: "Shared workspaces", free: false, pro: false, team: true },
];

function Cell({ included }: { included: boolean }) {
  return included ? (
    <Check size={16} strokeWidth={2} className="text-primary mx-auto" />
  ) : (
    <Minus size={16} strokeWidth={2} className="text-muted-foreground mx-auto" />
  );
}

export default function ComparisonSection2() {
  return (
    <div className="px-6 py-14">
      <h2 className="text-center text-3xl font-semibold tracking-tight">Feature matrix</h2>
      <div className="mx-auto mt-8 max-w-3xl">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-48" />
              <TableHead className="text-center">Free</TableHead>
              <TableHead className="text-center">Pro</TableHead>
              <TableHead className="text-center">Team</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {FEATURES.map((f) => (
              <TableRow key={f.label}>
                <TableCell className="font-medium">{f.label}</TableCell>
                <TableCell><Cell included={f.free} /></TableCell>
                <TableCell><Cell included={f.pro} /></TableCell>
                <TableCell><Cell included={f.team} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
