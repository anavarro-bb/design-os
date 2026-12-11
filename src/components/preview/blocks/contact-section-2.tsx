import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const DETAILS = [
  { icon: Mail, label: "hello@northwind.io" },
  { icon: Phone, label: "+1 (415) 555-0132" },
  { icon: MapPin, label: "500 Market St, San Francisco, CA" },
];

export default function ContactSection2() {
  return (
    <div className="bg-background grid gap-10 px-6 py-14 md:grid-cols-2">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Talk to our team</h2>
        <p className="text-muted-foreground mt-2 text-sm">
          Reach out about pricing, implementation or a custom plan for Northwind.
        </p>
        <ul className="mt-6 space-y-3">
          {DETAILS.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 text-sm">
              <Icon size={16} strokeWidth={1.75} className="text-muted-foreground" />
              {label}
            </li>
          ))}
        </ul>
      </div>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="cs2-name">Full name</FieldLabel>
          <Input id="cs2-name" placeholder="Priya Shah" />
        </Field>
        <Field>
          <FieldLabel htmlFor="cs2-company">Company</FieldLabel>
          <Input id="cs2-company" placeholder="Northwind Labs" />
        </Field>
        <Field>
          <FieldLabel htmlFor="cs2-message">What can we help with?</FieldLabel>
          <Textarea id="cs2-message" rows={4} />
        </Field>
        <Button className="w-full">Request a callback</Button>
      </FieldGroup>
    </div>
  );
}
