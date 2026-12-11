export default function RichTextSection1() {
  return (
    <div className="px-6 py-14">
      <article className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">Why we stopped shipping one-off components</h1>
        <p className="text-muted-foreground mt-2 text-sm">Published Nov 18 · 6 min read</p>
        <div className="mt-8 flex flex-col gap-4 text-sm leading-relaxed">
          <p>
            Every new feature used to start the same way: a designer handed over a mock, and an engineer rebuilt
            the button, the card and the table from scratch. The result looked close enough, but never quite
            matched the last one.
          </p>
          <h2 className="mt-2 text-xl font-medium">The fix wasn&apos;t more guidelines</h2>
          <p>
            Documentation helps, but it doesn&apos;t enforce anything. What changed the outcome was moving the
            decisions into code: tokens for color and spacing, primitives for behavior, and a registry so every
            team installs the same thing.
          </p>
          <p>
            Six months later, reviews catch far fewer inconsistencies, and nobody argues about border radius
            anymore.
          </p>
        </div>
      </article>
    </div>
  );
}
