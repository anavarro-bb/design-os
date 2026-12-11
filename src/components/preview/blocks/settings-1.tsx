import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSeparator, FieldTitle } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

export default function Settings1() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-lg">
        <FieldTitle className="text-base">Notifications</FieldTitle>
        <p className="text-muted-foreground mt-1 text-sm">Choose what you want to be notified about.</p>
        <FieldGroup className="mt-5">
          <Field orientation="horizontal">
            <Switch id="settings1-comments" defaultChecked />
            <div>
              <FieldLabel htmlFor="settings1-comments">Review comments</FieldLabel>
              <FieldDescription>Get notified when someone comments on your system.</FieldDescription>
            </div>
          </Field>
          <FieldSeparator />
          <Field orientation="horizontal">
            <Switch id="settings1-lint" defaultChecked />
            <div>
              <FieldLabel htmlFor="settings1-lint">Lint failures</FieldLabel>
              <FieldDescription>Alert when a change introduces a contrast or token violation.</FieldDescription>
            </div>
          </Field>
          <FieldSeparator />
          <Field orientation="horizontal">
            <Switch id="settings1-digest" />
            <div>
              <FieldLabel htmlFor="settings1-digest">Weekly digest</FieldLabel>
              <FieldDescription>A summary of registry installs and component usage.</FieldDescription>
            </div>
          </Field>
        </FieldGroup>
        <div className="mt-6 flex justify-end">
          <Button>Save preferences</Button>
        </div>
      </div>
    </div>
  );
}
