import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldTitle } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Settings10() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-lg">
        <FieldTitle className="text-base">Public bio</FieldTitle>
        <p className="text-muted-foreground mt-1 text-sm">Shown on your profile in the registry directory.</p>
        <FieldGroup className="mt-5">
          <Field>
            <FieldLabel htmlFor="settings10-bio">Bio</FieldLabel>
            <Textarea id="settings10-bio" defaultValue="Design systems lead building the Nova component library." />
            <FieldDescription>Up to 160 characters.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="settings10-site">Website</FieldLabel>
            <Input id="settings10-site" defaultValue="nova.systems" />
          </Field>
          <Field>
            <FieldLabel htmlFor="settings10-twitter">X / Twitter</FieldLabel>
            <Input id="settings10-twitter" defaultValue="@irisnovak" />
          </Field>
        </FieldGroup>
        <div className="mt-6 flex justify-end">
          <Button>Save bio</Button>
        </div>
      </div>
    </div>
  );
}
