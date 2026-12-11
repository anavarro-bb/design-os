import { Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const ROWS = [
  { name: "Button", status: "Stable", usage: "1,204" },
  { name: "Data table", status: "Stable", usage: "318" },
  { name: "Command palette", status: "Beta", usage: "92" },
];

export default function AppShell5() {
  return (
    <div className="bg-background">
      <header className="flex h-14 items-center gap-4 border-b px-4">
        <div className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md text-xs font-semibold">
          A
        </div>
        <InputGroup className="w-56">
          <InputGroupAddon>
            <Search size={14} strokeWidth={1.75} />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search components" />
        </InputGroup>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell size={16} strokeWidth={1.75} />
          </Button>
          <Avatar className="size-7">
            <AvatarFallback>AN</AvatarFallback>
          </Avatar>
        </div>
      </header>
      <div className="flex items-end justify-between gap-4 px-6 py-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Component registry</h1>
          <p className="text-muted-foreground mt-1 text-sm">62 components, wired to your tokens.</p>
        </div>
        <Badge variant="secondary">3 in beta</Badge>
      </div>
      <div className="px-6 pb-6">
        <div className="overflow-hidden rounded-xl border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Component</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Usage</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ROWS.map((r) => (
                <TableRow key={r.name}>
                  <TableCell className="font-medium">{r.name}</TableCell>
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
    </div>
  );
}
