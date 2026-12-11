import { CheckCircle2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const POINTS = [
  "Token-driven theming out of the box",
  "62 components wired to your system",
  "Export as an installable registry",
];

export default function Hero3() {
  return (
    <div className="grid gap-10 px-6 py-16 md:grid-cols-2 md:items-center">
      <div>
        <Badge variant="secondary">New: ProBlocks</Badge>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance">
          Design systems that ship themselves
        </h1>
        <ul className="mt-6 space-y-3 text-sm">
          {POINTS.map((p) => (
            <li key={p} className="flex items-start gap-2.5">
              <CheckCircle2 size={18} strokeWidth={1.75} className="text-primary mt-0.5 shrink-0" />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex gap-3">
          <Button>Start building</Button>
          <Button variant="outline">Watch demo</Button>
        </div>
      </div>
      <Card>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Acme Systems</p>
            <Badge>Live</Badge>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["--primary", "--radius", "--ring"].map((t) => (
              <div key={t} className="bg-muted h-12 rounded-md border" />
            ))}
          </div>
          <div className="flex items-center justify-between pt-2">
            <AvatarGroup>
              <Avatar size="sm">
                <AvatarFallback>IN</AvatarFallback>
              </Avatar>
              <Avatar size="sm">
                <AvatarFallback>MW</AvatarFallback>
              </Avatar>
              <Avatar size="sm">
                <AvatarFallback>SL</AvatarFallback>
              </Avatar>
            </AvatarGroup>
            <p className="text-muted-foreground text-xs">3 editors online</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
