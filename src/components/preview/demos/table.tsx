import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { VariantGrid, VariantRow } from "../variant-grid";

const ROWS = [
  { token: "--primary", light: "oklch(0.205 0 0)", dark: "oklch(0.922 0 0)" },
  { token: "--secondary", light: "oklch(0.97 0 0)", dark: "oklch(0.269 0 0)" },
  { token: "--muted", light: "oklch(0.97 0 0)", dark: "oklch(0.269 0 0)" },
  { token: "--border", light: "oklch(0.922 0 0)", dark: "oklch(1 0 0 / 10%)" },
];

const COMPONENTS = [
  { name: "Button", status: "Stable" },
  { name: "Select", status: "Stable" },
  { name: "Questionnaire", status: "Beta" },
  { name: "Trace", status: "New" },
];

export default function TableDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Default">
        <Table>
          <TableCaption>Core colour tokens for this system.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Token</TableHead>
              <TableHead>Light</TableHead>
              <TableHead className="text-right">Dark</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ROWS.map((r) => (
              <TableRow key={r.token}>
                <TableCell className="font-medium">{r.token}</TableCell>
                <TableCell>{r.light}</TableCell>
                <TableCell className="text-right">{r.dark}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={2}>Overridden</TableCell>
              <TableCell className="text-right">0</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </VariantRow>
      <VariantRow title="With status badges">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Component</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {COMPONENTS.map((c) => (
              <TableRow key={c.name}>
                <TableCell className="font-medium">{c.name}</TableCell>
                <TableCell className="text-right">
                  <Badge
                    variant={
                      c.status === "New" ? "default" : c.status === "Beta" ? "secondary" : "outline"
                    }
                  >
                    {c.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </VariantRow>
      <VariantRow title="With selection checkboxes">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-8">
                <Checkbox aria-label="Select all" />
              </TableHead>
              <TableHead>Component</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {COMPONENTS.slice(0, 3).map((c, i) => (
              <TableRow key={c.name}>
                <TableCell>
                  <Checkbox aria-label={`Select ${c.name}`} defaultChecked={i === 0} />
                </TableCell>
                <TableCell className="font-medium">{c.name}</TableCell>
                <TableCell className="text-right text-muted-foreground">{c.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </VariantRow>
      <VariantRow title="Striped / compact">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="h-8">Token</TableHead>
              <TableHead className="h-8 text-right">Light</TableHead>
              <TableHead className="h-8 text-right">Dark</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ROWS.map((r, i) => (
              <TableRow key={r.token} className={i % 2 === 1 ? "bg-muted/40" : undefined}>
                <TableCell className="py-1.5 text-xs font-medium">{r.token}</TableCell>
                <TableCell className="py-1.5 text-xs">{r.light}</TableCell>
                <TableCell className="py-1.5 text-right text-xs">{r.dark}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </VariantRow>
      <VariantRow title="In context">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Recent exports</CardTitle>
            <CardAction>
              <Button size="sm" variant="ghost">
                List rows
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <Table>
              <TableBody>
                {COMPONENTS.slice(0, 3).map((c) => (
                  <TableRow key={c.name} className="border-0">
                    <TableCell className="px-0 font-medium">{c.name}</TableCell>
                    <TableCell className="px-0 text-right text-muted-foreground">
                      {c.status}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </VariantRow>
    </VariantGrid>
  );
}
