import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const FAQS = [
  { q: "What's your response time?", a: "Under one business day for all plans." },
  { q: "Do you offer onboarding calls?", a: "Yes, included on Team and Enterprise plans." },
];

export default function ContactSection5() {
  return (
    <div className="bg-background grid gap-10 px-6 py-14 md:grid-cols-2">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Frequently asked</h2>
        <dl className="mt-6 space-y-5">
          {FAQS.map(({ q, a }) => (
            <div key={q}>
              <dt className="text-sm font-medium">{q}</dt>
              <dd className="text-muted-foreground mt-1 text-sm">{a}</dd>
            </div>
          ))}
        </dl>
      </div>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="cs5-email">Still stuck? Email us</FieldLabel>
          <Input id="cs5-email" type="email" placeholder="you@example.com" />
        </Field>
        <Field>
          <FieldLabel htmlFor="cs5-message">Question</FieldLabel>
          <Textarea id="cs5-message" rows={4} />
        </Field>
        <Button className="w-full">Submit question</Button>
      </FieldGroup>
    </div>
  );
}
