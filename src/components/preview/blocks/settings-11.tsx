import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSeparator, FieldTitle } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export default function Settings11() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-lg">
        <FieldTitle className="text-base">Security</FieldTitle>
        <p className="text-muted-foreground mt-1 text-sm">Keep your account locked down.</p>
        <FieldGroup className="mt-5">
          <Field>
            <FieldLabel htmlFor="settings11-current">Current password</FieldLabel>
            <Input id="settings11-current" type="password" />
          </Field>
          <Field>
            <FieldLabel htmlFor="settings11-new">New password</FieldLabel>
            <Input id="settings11-new" type="password" />
            <FieldDescription>At least 8 characters, one number.</FieldDescription>
          </Field>
        </FieldGroup>
        <FieldSeparator className="my-5" />
        <Field orientation="horizontal">
          <Switch id="settings11-2fa" defaultChecked />
          <div>
            <FieldLabel htmlFor="settings11-2fa">Two-factor authentication</FieldLabel>
            <FieldDescription>Require a code from your authenticator app at sign-in.</FieldDescription>
          </div>
        </Field>
        <div className="mt-6 flex justify-end">
          <Button>Update security</Button>
        </div>
      </div>
    </div>
  );
}
