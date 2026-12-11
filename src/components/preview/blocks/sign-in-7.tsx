import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function SignIn7() {
  return (
    <div className="grid place-items-center px-6 py-14">
      <Card className="w-full max-w-sm">
        <CardHeader className="items-center text-center">
          <AvatarGroup className="mb-2">
            <Avatar size="sm"><AvatarFallback>IN</AvatarFallback></Avatar>
            <Avatar size="sm"><AvatarFallback>MW</AvatarFallback></Avatar>
            <Avatar size="sm"><AvatarFallback>SL</AvatarFallback></Avatar>
          </AvatarGroup>
          <CardTitle>Join 9 teammates at Nova</CardTitle>
          <CardDescription>Sign in with your workspace email.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Field>
            <FieldLabel htmlFor="signin7-email">Email</FieldLabel>
            <Input id="signin7-email" type="email" placeholder="you@nova.systems" />
          </Field>
          <Button className="w-full">Continue</Button>
        </CardContent>
      </Card>
    </div>
  );
}
