import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

export default function Forms3() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <CardTitle>Export settings</CardTitle>
          <CardDescription>Choose the format and framework for your registry.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="responsive">
              <FieldLabel htmlFor="forms3-format">Format</FieldLabel>
              <NativeSelect id="forms3-format" defaultValue="registry">
                <NativeSelectOption value="registry">shadcn registry</NativeSelectOption>
                <NativeSelectOption value="npm">npm package</NativeSelectOption>
                <NativeSelectOption value="zip">Raw files (.zip)</NativeSelectOption>
              </NativeSelect>
            </Field>
            <Field orientation="responsive">
              <FieldLabel htmlFor="forms3-framework">Framework</FieldLabel>
              <NativeSelect id="forms3-framework" defaultValue="next">
                <NativeSelectOption value="next">Next.js</NativeSelectOption>
                <NativeSelectOption value="vite">Vite</NativeSelectOption>
                <NativeSelectOption value="remix">Remix</NativeSelectOption>
              </NativeSelect>
            </Field>
          </FieldGroup>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline">Cancel</Button>
          <Button>Export</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
