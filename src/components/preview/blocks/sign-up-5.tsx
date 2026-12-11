import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

export default function SignUp5() {
  return (
    <div className="grid place-items-center px-6 py-14">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Set up your workspace
            <Badge variant="secondary">Step 1 of 2</Badge>
          </CardTitle>
          <CardDescription>Tell us how your team will use the system.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Field>
            <FieldLabel htmlFor="signup5-workspace">Workspace name</FieldLabel>
            <Input id="signup5-workspace" placeholder="Acme Systems" />
          </Field>
          <Field>
            <FieldLabel htmlFor="signup5-usecase">Primary use case</FieldLabel>
            <NativeSelect id="signup5-usecase" defaultValue="marketing">
              <NativeSelectOption value="marketing">Marketing site</NativeSelectOption>
              <NativeSelectOption value="product">Product dashboard</NativeSelectOption>
              <NativeSelectOption value="both">Both</NativeSelectOption>
            </NativeSelect>
          </Field>
        </CardContent>
        <CardContent className="flex justify-between pt-0">
          <Button variant="ghost">Back</Button>
          <Button>Continue</Button>
        </CardContent>
      </Card>
    </div>
  );
}
