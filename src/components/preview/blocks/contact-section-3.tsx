import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactSection3() {
  return (
    <div className="bg-background grid gap-8 px-6 py-14 md:grid-cols-2">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Visit our studio</h2>
        <p className="text-muted-foreground mt-2 text-sm">
          Drop by our Valencia office, or send a note and we&apos;ll get back to you.
        </p>
        <AspectRatio ratio={4 / 3} className="bg-muted mt-6 grid place-items-center rounded-lg">
          <span className="text-muted-foreground text-sm">Map — Carrer de Colón 14, Valencia</span>
        </AspectRatio>
      </div>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="cs3-name">Name</FieldLabel>
          <Input id="cs3-name" placeholder="Marc Oliver" />
        </Field>
        <Field>
          <FieldLabel htmlFor="cs3-email">Email</FieldLabel>
          <Input id="cs3-email" type="email" placeholder="marc@studio.com" />
        </Field>
        <Field>
          <FieldLabel htmlFor="cs3-message">Message</FieldLabel>
          <Textarea id="cs3-message" rows={4} />
        </Field>
        <Button className="w-full">Send</Button>
      </FieldGroup>
    </div>
  );
}
