import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function SignUp6() {
  return (
    <div className="grid place-items-center px-6 py-14">
      <Card className="w-full max-w-sm">
        <CardHeader className="items-center text-center">
          <Avatar size="lg" className="mb-2">
            <AvatarFallback>IN</AvatarFallback>
          </Avatar>
          <CardTitle>Iris Novak invited you</CardTitle>
          <CardDescription>Join Nova Systems as an editor.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Field>
            <FieldLabel htmlFor="signup6-name">Full name</FieldLabel>
            <Input id="signup6-name" placeholder="Jordan Ellis" />
          </Field>
          <Field>
            <FieldLabel htmlFor="signup6-password">Password</FieldLabel>
            <Input id="signup6-password" type="password" />
          </Field>
          <Button className="w-full">Accept invite</Button>
        </CardContent>
      </Card>
    </div>
  );
}
