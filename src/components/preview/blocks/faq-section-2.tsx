const FAQS = [
  { q: "How many styles ship by default?", a: "Six base styles, each with full light and dark token sets." },
  { q: "Can components share tokens across styles?", a: "Yes, tokens live above the style layer so components stay portable." },
  { q: "Is the registry export versioned?", a: "Every export is tagged, so a consuming app can pin a specific revision." },
  { q: "What's the difference from a component library?", a: "A registry ships source, not a package — you own and can edit every file." },
];

export default function FaqSection2() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">FAQ</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">Questions, answered</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl gap-x-10 gap-y-8 sm:grid-cols-2">
        {FAQS.map((faq) => (
          <div key={faq.q}>
            <h3 className="font-medium">{faq.q}</h3>
            <p className="text-muted-foreground mt-1.5 text-sm text-pretty">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
