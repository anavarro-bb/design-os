import { MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { FieldTitle } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const MEMBERS = [
  { name: "Iris Novak", email: "iris@nova.systems", role: "admin" },
  { name: "Marcus Webb", email: "marcus@nova.systems", role: "editor" },
  { name: "Soo-ah Lim", email: "soo@nova.systems", role: "viewer" },
];

export default function Settings6() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <FieldTitle className="text-base">Members</FieldTitle>
        <p className="text-muted-foreground mt-1 text-sm">Manage who can edit this design system.</p>
        <div className="mt-5 overflow-hidden rounded-xl border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {MEMBERS.map((m) => (
                <TableRow key={m.email}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar size="sm">
                        <AvatarFallback>{m.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{m.name}</p>
                        <p className="text-muted-foreground text-xs">{m.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <NativeSelect defaultValue={m.role} className="h-8 w-28">
                      <NativeSelectOption value="admin">Admin</NativeSelectOption>
                      <NativeSelectOption value="editor">Editor</NativeSelectOption>
                      <NativeSelectOption value="viewer">Viewer</NativeSelectOption>
                    </NativeSelect>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon-sm" aria-label="More">
                      <MoreHorizontal size={16} strokeWidth={1.75} />
                    </Button>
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
