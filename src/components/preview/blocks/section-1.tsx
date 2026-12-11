export default function Section1() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-xl font-semibold tracking-tight">Versioning policy</h2>
        <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
          Nova follows semantic versioning. Patch releases fix bugs without changing any public API. Minor releases
          add components or props without breaking existing usage. Major releases may rename tokens or remove
          deprecated props, and always ship with a migration guide.
        </p>
      </div>
    </div>
  );
}
