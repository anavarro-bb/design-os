import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const MEMBERS = [
  { name: "Iris Novak", email: "iris@acme.systems", role: "Owner" },
  { name: "Marcus Webb", email: "marcus@acme.systems", role: "Admin" },
  { name: "Soo-ah Lim", email: "sooah@acme.systems", role: "Member" },
];

export default function Tables2() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead>Role</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MEMBERS.map((m) => (
              <TableRow key={m.name}>
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    <Avatar size="sm">
                      <AvatarFallback>{m.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="leading-tight">
                      <p className="font-medium">{m.name}</p>
                      <p className="text-muted-foreground text-xs">{m.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{m.role}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">Manage</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
