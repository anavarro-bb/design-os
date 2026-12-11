import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const LINES = [
  "$ npx shadcn@latest add registry.json",
  "✓ Installing 6 components",
  "✓ Writing tokens to app/globals.css",
  "✓ Registry ready at /r/system.json",
];

export default function HeroSection16() {
  return (
    <div className="grid gap-8 px-6 py-16 md:grid-cols-2 md:items-center">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight text-balance">
          Install your design system with one command
        </h1>
        <p className="text-muted-foreground mt-4 text-pretty">
          No zip files, no copy-pasting components. Point the CLI at your registry and
          it&apos;s wired up end to end.
        </p>
        <Button className="mt-6">Generate a registry</Button>
      </div>
      <Card className="bg-foreground text-background">
        <CardContent className="space-y-1.5 p-5 font-mono text-xs">
          {LINES.map((line) => (
            <p key={line} className="text-background/80">
              {line}
            </p>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
