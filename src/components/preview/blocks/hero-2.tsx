import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Hero2() {
  return (
    <div className="grid gap-8 px-6 py-16 md:grid-cols-2 md:items-center">
      <div>
        <p className="text-muted-foreground text-sm font-medium">Design systems</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance">
          Your tokens, every component, one export
        </h1>
        <p className="text-muted-foreground mt-4 text-pretty">
          Edit light and dark separately, lint for contrast, then hand engineering a registry the
          shadcn CLI installs.
        </p>
        <div className="mt-6 flex gap-3">
          <Button>Create a system</Button>
          <Button variant="ghost">Read the docs</Button>
        </div>
      </div>
      <Card>
        <CardContent className="grid grid-cols-3 gap-3 p-6">
          {["--primary", "--secondary", "--muted", "--accent", "--border", "--ring"].map((t) => (
            <div key={t} className="space-y-2">
              <div className="bg-muted h-10 rounded-md border" />
              <p className="text-muted-foreground font-mono text-xs">{t}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
