import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactSection1() {
  return (
    <div className="grid place-items-center px-6 py-14">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Get in touch</CardTitle>
          <CardDescription>We usually reply within one business day.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="responsive">
              <Field>
                <FieldLabel htmlFor="cs1-name">Name</FieldLabel>
                <Input id="cs1-name" placeholder="Jordan Lee" />
              </Field>
              <Field>
                <FieldLabel htmlFor="cs1-email">Email</FieldLabel>
                <Input id="cs1-email" type="email" placeholder="jordan@company.com" />
              </Field>
            </Field>
            <Field>
              <FieldLabel htmlFor="cs1-message">Message</FieldLabel>
              <Textarea id="cs1-message" placeholder="Tell us what you're building." rows={4} />
            </Field>
            <Button className="w-full">Send message</Button>
          </FieldGroup>
        </CardContent>
      </Card>
    </div>
  );
}
