import { Button } from "@/components/ui/button";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function ContactSection10() {
  return (
    <div className="grid place-items-center px-6 py-16">
      <div className="w-full max-w-sm text-center">
        <h2 className="text-xl font-semibold tracking-tight">Let&apos;s talk</h2>
        <p className="text-muted-foreground mt-1 text-sm">One line is enough to start.</p>
        <FieldGroup className="mt-6 text-left">
          <Field>
            <Input placeholder="Your email" type="email" />
          </Field>
          <Button className="w-full">Contact me</Button>
        </FieldGroup>
      </div>
    </div>
  );
}
