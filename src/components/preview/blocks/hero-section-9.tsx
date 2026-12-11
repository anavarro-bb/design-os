import { Button } from "@/components/ui/button";

const TEAMS = ["Northwind", "Acme Labs", "Vertex", "Loom & Co", "Halcyon"];

export default function HeroSection9() {
  return (
    <div className="px-6 py-20 text-center">
      <h1 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-balance">
        The design-system layer teams standardize on
      </h1>
      <p className="text-muted-foreground mx-auto mt-4 max-w-lg text-pretty">
        Tokens, components and a registry export, built for teams that ship product every week.
      </p>
      <div className="mt-7 flex justify-center">
        <Button>Start building</Button>
      </div>
      <p className="text-muted-foreground mt-12 text-xs font-medium tracking-wide uppercase">
        Trusted by product teams at
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {TEAMS.map((team) => (
          <span key={team} className="text-muted-foreground/70 text-sm font-semibold">
            {team}
          </span>
        ))}
      </div>
    </div>
  );
}
