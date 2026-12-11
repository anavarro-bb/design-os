import { Terminal } from "lucide-react";

const SNIPPET = `npx shadcn add @acme/registry
> resolving 62 components…
> writing tokens.css
> done in 1.4s`;

export default function FeatureSection16() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-4xl items-center gap-10 sm:grid-cols-2">
        <div>
          <p className="text-muted-foreground text-sm font-medium">Developer experience</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">One command, fully wired</h2>
          <p className="text-muted-foreground mt-3 text-sm">
            The CLI resolves every token and component dependency, writes a local{" "}
            <code className="bg-muted rounded px-1 py-0.5 text-xs">tokens.css</code>, and leaves
            nothing to configure by hand.
          </p>
        </div>
        <div className="bg-foreground text-background rounded-lg p-4 font-mono text-xs">
          <div className="mb-2 flex items-center gap-1.5 opacity-60">
            <Terminal size={12} />
            <span>terminal</span>
          </div>
          <pre className="whitespace-pre-wrap">{SNIPPET}</pre>
        </div>
      </div>
    </div>
  );
}
