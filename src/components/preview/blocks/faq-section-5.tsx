const FAQS = [
  { q: "License for commercial use?", a: "Included in every paid plan." },
  { q: "Self-hosted registry?", a: "Export a static manifest and host it anywhere." },
  { q: "Team seats?", a: "Unlimited editors on the Team plan." },
  { q: "Figma sync?", a: "Tokens sync both directions via the plugin." },
];

export default function FaqSection5() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-lg">
        <h2 className="text-lg font-semibold tracking-tight">FAQ</h2>
        <ul className="divide-y">
          {FAQS.map((faq) => (
            <li key={faq.q} className="flex items-center justify-between gap-6 py-2.5 text-sm">
              <span className="font-medium">{faq.q}</span>
              <span className="text-muted-foreground text-right">{faq.a}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
