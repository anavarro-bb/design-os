import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function SignIn9() {
  return (
    <div className="grid place-items-center px-6 py-14">
      <Card className="w-full max-w-sm">
        <CardHeader className="items-center text-center">
          <div className="bg-muted mb-2 grid size-10 place-items-center rounded-full">
            <Mail size={18} strokeWidth={1.75} />
          </div>
          <CardTitle>Sign in with a link</CardTitle>
          <CardDescription>No password. We&apos;ll email you a one-time sign-in link.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Field>
            <FieldLabel htmlFor="signin9-email">Email</FieldLabel>
            <Input id="signin9-email" type="email" placeholder="you@company.com" />
          </Field>
          <Button className="w-full">Send magic link</Button>
        </CardContent>
      </Card>
    </div>
  );
}
