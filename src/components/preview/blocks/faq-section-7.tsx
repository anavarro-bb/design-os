import { HelpCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const FAQS = [
  { q: "Can non-engineers edit tokens?", a: "The visual editor needs no code; export is a one-click action." },
  { q: "Does export include documentation?", a: "Yes, usage docs generate alongside each component." },
  { q: "What's the component naming convention?", a: "PascalCase symbols, kebab-case files, matching the registry id." },
];

export default function FaqSection7() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">FAQ</h2>
      </div>
      <div className="mx-auto mt-8 max-w-2xl space-y-3">
        {FAQS.map((faq) => (
          <Card key={faq.q}>
            <CardContent className="flex gap-3">
              <HelpCircle size={18} strokeWidth={1.75} className="text-primary mt-0.5 shrink-0" />
              <div>
                <p className="font-medium">{faq.q}</p>
                <p className="text-muted-foreground mt-1 text-sm">{faq.a}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
