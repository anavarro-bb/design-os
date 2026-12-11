import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Field, FieldLabel, FieldGroup, FieldSeparator } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export default function Forms2() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <CardTitle>Invite a teammate</CardTitle>
          <CardDescription>They will receive an email with a link to join.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="responsive">
              <FieldLabel htmlFor="forms2-name">Full name</FieldLabel>
              <Input id="forms2-name" placeholder="Jordan Ellis" />
            </Field>
            <Field orientation="responsive">
              <FieldLabel htmlFor="forms2-email">Email</FieldLabel>
              <Input id="forms2-email" type="email" placeholder="jordan@acme.systems" />
            </Field>
            <FieldSeparator />
            <Field orientation="horizontal">
              <Switch id="forms2-admin" />
              <FieldLabel htmlFor="forms2-admin">Grant admin access</FieldLabel>
            </Field>
          </FieldGroup>
        </CardContent>
        <CardFooter className="justify-end">
          <Button className="w-full">Send invite</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
