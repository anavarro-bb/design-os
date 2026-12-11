export default function RichTextSection2() {
  return (
    <div className="px-6 py-14">
      <article className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">What a token-first system actually buys you</h1>
        <div className="mt-8 flex flex-col gap-4 text-sm leading-relaxed">
          <p>
            Tokens are not a styling convenience. They&apos;re the single place a decision lives, which means a
            rebrand or a dark mode pass touches one file instead of three hundred components.
          </p>
          <blockquote className="border-primary border-l-2 py-1 pl-4 text-base font-medium text-balance">
            “The moment we moved color into tokens, our dark mode shipped in an afternoon instead of a sprint.”
          </blockquote>
          <p>
            That speed compounds. Every component built on top of tokens inherits the fix automatically, so the
            team spends review time on behavior, not on whether a hex code drifted.
          </p>
        </div>
      </article>
    </div>
  );
}
