import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const INVOICES = [
  { id: "INV-2041", client: "Horizon Capital", amount: "$4,200.00", status: "Paid" },
  { id: "INV-2040", client: "Meridian Ventures", amount: "$1,850.00", status: "Pending" },
  { id: "INV-2039", client: "Alder & Finch LLP", amount: "$9,600.00", status: "Paid" },
  { id: "INV-2038", client: "Blackstone Court", amount: "$720.00", status: "Overdue" },
] as const;

const STATUS_VARIANT = {
  Paid: "secondary",
  Pending: "outline",
  Overdue: "destructive",
} as const;

export function RecentInvoices() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Invoices</CardTitle>
        <CardDescription>Billed this cycle, by client.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Client</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {INVOICES.map((inv) => (
              <TableRow key={inv.id}>
                <TableCell className="font-medium">{inv.id}</TableCell>
                <TableCell className="text-muted-foreground">{inv.client}</TableCell>
                <TableCell className="text-right">{inv.amount}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={STATUS_VARIANT[inv.status]}>{inv.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
