import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const BARS = [
  { label: "Mon", heightClass: "h-[40%]" },
  { label: "Tue", heightClass: "h-[65%]" },
  { label: "Wed", heightClass: "h-[52%]" },
  { label: "Thu", heightClass: "h-[80%]" },
  { label: "Fri", heightClass: "h-[58%]" },
];

export default function Card10() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-xs">
        <CardHeader>
          <CardTitle>Weekly installs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-24 items-end gap-2">
            {BARS.map((b) => (
              <div key={b.label} className="flex flex-1 flex-col items-center gap-1.5">
                <div className={`w-full rounded-t-sm bg-primary ${b.heightClass}`} />
                <span className="text-muted-foreground text-xs">{b.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
