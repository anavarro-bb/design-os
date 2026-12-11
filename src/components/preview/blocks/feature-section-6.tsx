import { Blocks, SwatchBook, Workflow } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const FEATURES = [
  { icon: Blocks, title: "Composable primitives", body: "62 components built on the same accessible base, ready to compose into any block." },
  { icon: SwatchBook, title: "Token-first styling", body: "Color, radius and spacing live as tokens, not hardcoded values scattered across files." },
  { icon: Workflow, title: "Automated export", body: "Publish your system as a versioned registry the CLI installs in one command." },
];

export default function FeatureSection6() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Feature</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">Three pillars of the system</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, body }) => (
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
