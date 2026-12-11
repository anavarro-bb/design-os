const GROUPS = [
  {
    topic: "Tokens",
    items: [
      { q: "Where do tokens live?", a: "In a single tokens.json consumed by every style." },
      { q: "Can I add a custom token?", a: "Yes, custom tokens appear in the editor sidebar immediately." },
    ],
  },
  {
    topic: "Components",
    items: [
      { q: "Can I fork a component?", a: "Detach it from the base style to edit without affecting siblings." },
      { q: "Are variants typed?", a: "Every variant prop is generated with full TypeScript types." },
    ],
  },
];

export default function FaqSection3() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-[180px_1fr]">
        <nav className="flex flex-row gap-4 md:flex-col">
          {GROUPS.map((group) => (
            <a key={group.topic} href={`#${group.topic}`} className="text-muted-foreground hover:text-foreground text-sm font-medium">
              {group.topic}
            </a>
          ))}
        </nav>
        <div className="space-y-8">
          {GROUPS.map((group) => (
            <div key={group.topic} id={group.topic}>
              <h3 className="text-sm font-semibold">{group.topic}</h3>
              <div className="mt-3 space-y-4">
                {group.items.map((item) => (
                  <div key={item.q}>
                    <p className="font-medium">{item.q}</p>
                    <p className="text-muted-foreground mt-1 text-sm">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
