import { TriangleAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function SignIn10() {
  return (
    <div className="grid place-items-center px-6 py-14">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>Continue to your design systems.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert variant="destructive">
            <TriangleAlert />
            <AlertTitle>Incorrect password</AlertTitle>
            <AlertDescription>Check your password and try again, or reset it.</AlertDescription>
          </Alert>
          <Field>
            <FieldLabel htmlFor="signin10-email">Email</FieldLabel>
            <Input id="signin10-email" type="email" defaultValue="iris@nova.systems" />
          </Field>
          <Field>
            <FieldLabel htmlFor="signin10-password">Password</FieldLabel>
            <Input id="signin10-password" type="password" aria-invalid />
          </Field>
          <Button className="w-full">Sign in</Button>
        </CardContent>
      </Card>
    </div>
  );
}
