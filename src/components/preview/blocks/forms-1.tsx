import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Field, FieldLabel, FieldDescription, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Forms1() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <CardTitle>Project details</CardTitle>
          <CardDescription>Update the name and description for this design system.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="forms1-name">Project name</FieldLabel>
              <Input id="forms1-name" defaultValue="Acme Design System" />
            </Field>
            <Field>
              <FieldLabel htmlFor="forms1-desc">Description</FieldLabel>
              <Textarea id="forms1-desc" defaultValue="Internal system powering the dashboard and marketing site." />
              <FieldDescription>Visible to everyone with access to this workspace.</FieldDescription>
            </Field>
          </FieldGroup>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline">Cancel</Button>
          <Button>Save changes</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
