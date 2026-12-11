import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const VARIANTS = [
  { label: "Variant A", radiusClass: "rounded-sm", note: "Sharper corners, denser tables." },
  { label: "Variant B", radiusClass: "rounded-lg", note: "Current default across the registry." },
];

export default function Generation4() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-lg gap-3 sm:grid-cols-2">
        {VARIANTS.map((variant) => (
          <Card key={variant.label}>
            <CardHeader>
              <CardTitle className="text-sm">{variant.label}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className={`bg-muted h-16 ${variant.radiusClass}`} />
              <p className="text-muted-foreground text-xs">{variant.note}</p>
            </CardContent>
            <CardFooter>
              <Button size="sm" variant="outline" className="w-full">
                Use this variant
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
