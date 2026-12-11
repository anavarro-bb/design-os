import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ROWS = [
  { label: "Version", value: "4.2.0" },
  { label: "License", value: "MIT" },
  { label: "Bundle size", value: "4.1kb gzip" },
  { label: "Peer deps", value: "React 19" },
];

export default function DescriptionList4() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <CardTitle>Package details</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-2 gap-y-3 text-sm">
            {ROWS.map((r) => (
              <div key={r.label} className="contents">
                <dt className="text-muted-foreground">{r.label}</dt>
                <dd className="font-medium">{r.value}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
