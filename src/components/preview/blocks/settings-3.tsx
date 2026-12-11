import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldTitle } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function Settings3() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-lg">
        <FieldTitle className="text-base">Profile</FieldTitle>
        <p className="text-muted-foreground mt-1 text-sm">This is how teammates will see you in the registry.</p>
        <div className="mt-5 flex items-center gap-3">
          <Avatar size="lg">
            <AvatarFallback>IN</AvatarFallback>
          </Avatar>
          <Button variant="outline" size="sm">Change avatar</Button>
        </div>
        <FieldGroup className="mt-5">
          <Field orientation="responsive">
            <FieldLabel htmlFor="settings3-name">Full name</FieldLabel>
            <Input id="settings3-name" defaultValue="Iris Novak" />
          </Field>
          <Field orientation="responsive">
            <FieldLabel htmlFor="settings3-email">Email</FieldLabel>
            <Input id="settings3-email" type="email" defaultValue="iris@nova.systems" />
            <FieldDescription>Used for sign-in and billing receipts.</FieldDescription>
          </Field>
          <Field orientation="responsive">
            <FieldLabel htmlFor="settings3-title">Title</FieldLabel>
            <Input id="settings3-title" defaultValue="Design systems lead" />
          </Field>
        </FieldGroup>
        <div className="mt-6 flex justify-end">
          <Button>Save profile</Button>
        </div>
      </div>
    </div>
  );
}
