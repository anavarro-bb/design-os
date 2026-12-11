import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function Account3() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-center gap-3">
            <Avatar size="lg">
              <AvatarFallback>MJ</AvatarFallback>
            </Avatar>
            <Button size="sm" variant="outline">
              Change photo
            </Button>
          </div>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="account3-name">Full name</FieldLabel>
              <Input id="account3-name" defaultValue="Mara Jensen" />
            </Field>
            <Field>
              <FieldLabel htmlFor="account3-email">Email</FieldLabel>
              <Input id="account3-email" type="email" defaultValue="mara@orbital.co" />
            </Field>
          </FieldGroup>
        </CardContent>
        <CardFooter className="justify-end">
          <Button>Save changes</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
