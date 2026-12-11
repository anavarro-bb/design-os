import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function SignUp2() {
  return (
    <div className="grid place-items-center px-6 py-14">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Set up your workspace</CardTitle>
          <CardDescription>Step 2 of 2 — tell us about your team.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="responsive">
              <FieldLabel htmlFor="signup2-workspace">Workspace name</FieldLabel>
              <Input id="signup2-workspace" placeholder="Acme Systems" />
            </Field>
            <Field orientation="responsive">
              <FieldLabel htmlFor="signup2-size">Team size</FieldLabel>
              <Input id="signup2-size" placeholder="1-10" />
            </Field>
            <Field orientation="responsive">
              <FieldLabel htmlFor="signup2-role">Your role</FieldLabel>
              <Input id="signup2-role" placeholder="Design engineer" />
            </Field>
          </FieldGroup>
        </CardContent>
        <CardContent className="flex justify-between pt-0">
          <Button variant="ghost">Back</Button>
          <Button>Finish setup</Button>
        </CardContent>
      </Card>
    </div>
  );
}
