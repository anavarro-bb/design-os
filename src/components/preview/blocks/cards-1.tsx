import { FileText, Folder, Image as ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const PROJECTS = [
  { icon: Folder, name: "Design tokens", meta: "42 files", status: "Active" },
  { icon: FileText, name: "Component docs", meta: "18 pages", status: "Draft" },
  { icon: ImageIcon, name: "Brand assets", meta: "7 exports", status: "Active" },
];

export default function Cards1() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
        {PROJECTS.map(({ icon: Icon, name, meta, status }) => (
          <Card key={name}>
            <CardHeader>
              <div className="bg-muted text-muted-foreground grid size-9 place-items-center rounded-lg">
                <Icon size={16} strokeWidth={1.75} />
              </div>
              <CardTitle className="mt-2">{name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">{meta}</p>
            </CardContent>
            <CardFooter>
              <Badge variant={status === "Active" ? "default" : "secondary"}>{status}</Badge>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
