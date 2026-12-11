import { Check, Minus } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const ROWS = [
  { feature: "Component count", starter: "24", team: "62", enterprise: "62" },
  { feature: "Token editor", starter: true, team: true, enterprise: true },
  { feature: "Registry export", starter: false, team: true, enterprise: true },
  { feature: "Contrast linting", starter: false, team: true, enterprise: true },
  { feature: "Private registries", starter: false, team: false, enterprise: true },
] as const;

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === "string") return <TableCell className="text-center">{value}</TableCell>;
  return (
    <TableCell className="text-center">
      {value ? <Check size={16} className="text-primary mx-auto" /> : <Minus size={16} className="text-muted-foreground mx-auto" />}
    </TableCell>
  );
}

export default function FeatureSection8() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Compare plans by feature</h2>
      </div>
      <div className="mx-auto mt-10 max-w-3xl">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Feature</TableHead>
              <TableHead className="text-center">Starter</TableHead>
              <TableHead className="text-center">Team</TableHead>
              <TableHead className="text-center">Enterprise</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ROWS.map((row) => (
              <TableRow key={row.feature}>
                <TableCell className="font-medium">{row.feature}</TableCell>
                <Cell value={row.starter} />
                <Cell value={row.team} />
                <Cell value={row.enterprise} />
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
