export default function RichTextSection3() {
  return (
    <div className="px-6 py-14">
      <article className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">Installing your first block</h1>
        <div className="mt-8 flex flex-col gap-4 text-sm leading-relaxed">
          <p>
            Once the registry is published, any project can pull a block with a single command. Run the CLI
            against your registry URL, and it writes the component straight into your source tree.
          </p>
          <pre className="bg-muted overflow-x-auto rounded-lg border p-4 text-xs">
            <code>npx shadcn add https://registry.example.com/hero-section-6.json</code>
          </pre>
          <p>
            The file lands fully editable, not hidden behind an import from <code className="bg-muted rounded px-1.5 py-0.5 text-xs">node_modules</code>.
            Change a class, swap an icon, and it&apos;s yours — no fork required.
          </p>
        </div>
      </article>
    </div>
  );
}
