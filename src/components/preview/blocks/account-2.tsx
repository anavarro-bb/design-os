import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const ADDRESSES = [
  { label: "Home", line: "Carrer de la Pau 14, Valencia, Spain", primary: true },
  { label: "Office", line: "Av. Francia 22, Valencia, Spain", primary: false },
];

export default function Account2() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-xl font-semibold tracking-tight">Addresses</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {ADDRESSES.map((a) => (
            <Card key={a.label}>
              <CardContent className="flex items-start gap-3">
                <MapPin size={18} strokeWidth={1.75} className="text-muted-foreground mt-0.5" />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">{a.label}</p>
                    {a.primary && <Badge variant="secondary">Default</Badge>}
                  </div>
                  <p className="text-muted-foreground mt-1 text-sm">{a.line}</p>
                </div>
              </CardContent>
              <CardFooter className="justify-end gap-2">
                <Button size="sm" variant="outline">
                  Edit
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
