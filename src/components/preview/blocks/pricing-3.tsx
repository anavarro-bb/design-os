import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const ROWS = [
  ["Design systems", "1", "Unlimited", "Unlimited"],
  ["Components", "62", "62 + custom", "62 + custom"],
  ["ProBlocks", "—", "Full library", "Full library"],
  ["Shared workspaces", "—", "—", "Yes"],
];

export default function Pricing3() {
  return (
    <div className="px-6 py-14">
      <h2 className="text-center text-3xl font-semibold tracking-tight">Compare plans</h2>
      <div className="mx-auto mt-8 max-w-4xl overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-48" />
              <TableHead>Free</TableHead>
              <TableHead>Pro</TableHead>
              <TableHead>Team</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ROWS.map(([label, ...cells]) => (
              <TableRow key={label}>
                <TableCell className="font-medium">{label}</TableCell>
                {cells.map((c, i) => (
                  <TableCell key={i}>{c}</TableCell>
                ))}
              </TableRow>
            ))}
            <TableRow>
              <TableCell />
              <TableCell>
                <Button variant="outline" size="sm">Start</Button>
              </TableCell>
              <TableCell>
                <Button size="sm">Upgrade</Button>
              </TableCell>
              <TableCell>
                <Button variant="outline" size="sm">Contact</Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
