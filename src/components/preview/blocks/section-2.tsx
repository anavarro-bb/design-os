export default function Section2() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-2xl gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Built on tokens</h2>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            Every component reads color, spacing and radius from the same token set, so a single edit in Nova
            propagates to every surface that uses it.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Composable by default</h2>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            Primitives like Item and Field compose into higher-level blocks, so teams build new surfaces from parts
            that already match the system.
          </p>
        </div>
      </div>
    </div>
  );
}
