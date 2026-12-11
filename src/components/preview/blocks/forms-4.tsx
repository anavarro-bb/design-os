import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const ROLES = [
  { value: "viewer", label: "Viewer", desc: "Can view tokens and components." },
  { value: "editor", label: "Editor", desc: "Can edit tokens and publish changes." },
  { value: "admin", label: "Admin", desc: "Full access, including billing." },
];

export default function Forms4() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <CardTitle>Teammate role</CardTitle>
          <CardDescription>Choose what this teammate can do in the workspace.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldSet>
            <FieldLegend className="sr-only">Role</FieldLegend>
            <RadioGroup defaultValue="editor">
              <FieldGroup>
                {ROLES.map((r) => (
                  <Field key={r.value} orientation="horizontal">
                    <RadioGroupItem value={r.value} id={`forms4-${r.value}`} />
                    <div>
                      <FieldLabel htmlFor={`forms4-${r.value}`}>{r.label}</FieldLabel>
                      <FieldDescription>{r.desc}</FieldDescription>
                    </div>
                  </Field>
                ))}
              </FieldGroup>
            </RadioGroup>
          </FieldSet>
        </CardContent>
        <CardFooter className="justify-end">
          <Button className="w-full">Send invite</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
