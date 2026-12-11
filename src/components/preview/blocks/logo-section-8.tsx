const LOGOS = ["Nordic Finch", "Vantage Labs", "Oakwell", "Pulsegrid", "Harbor & Co", "Stratonix"];

export default function LogoSection8() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-4xl items-center gap-10 sm:grid-cols-2">
        <div>
          <p className="text-muted-foreground text-sm font-medium">Adoption</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">One registry, every product surface</h2>
          <p className="text-muted-foreground mt-3 text-sm">
            From internal tools to customer-facing dashboards, teams install the same primitives and skip the
            rebuild.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {LOGOS.map((name) => (
            <div key={name} className="bg-muted text-muted-foreground flex h-14 items-center justify-center rounded-lg border px-3 text-center text-sm font-medium">
              {name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
