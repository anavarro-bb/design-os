import { Heart, Home, PiggyBank, Plane } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const BENEFITS = [
  { icon: Heart, title: "Health coverage", body: "Full medical, dental and vision for you and your family." },
  { icon: Home, title: "Remote-first", body: "Work from anywhere, with a stipend for your setup." },
  { icon: Plane, title: "Flexible time off", body: "Take what you need, no accrual math required." },
  { icon: PiggyBank, title: "Equity for everyone", body: "Every full-time hire gets a meaningful grant." },
];

export default function CareerSection3() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Benefits</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">What you get when you join</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
        {BENEFITS.map(({ icon: Icon, title, body }) => (
          <Card key={title}>
            <CardHeader>
              <div className="bg-primary/10 text-primary mb-2 grid size-9 place-items-center rounded-lg">
                <Icon size={18} strokeWidth={1.75} />
              </div>
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">{body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
