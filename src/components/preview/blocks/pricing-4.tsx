import { Building2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const INCLUDED = [
  "Dedicated workspace",
  "SSO and audit logs",
  "Custom component review",
  "Uptime SLA",
];

export default function Pricing4() {
  return (
    <div className="px-6 py-14">
      <Card className="mx-auto max-w-2xl">
        <CardHeader>
          <div className="bg-muted text-foreground mb-3 grid size-9 place-items-center rounded-lg">
            <Building2 size={18} strokeWidth={1.75} />
          </div>
          <CardTitle className="text-xl">Enterprise</CardTitle>
          <CardDescription>For organizations running several systems at once.</CardDescription>
          <CardAction>
            <Button>Contact sales</Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-2.5 text-sm sm:grid-cols-2">
            {INCLUDED.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <CheckCircle2 size={16} strokeWidth={1.75} className="text-primary" />
                {f}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
