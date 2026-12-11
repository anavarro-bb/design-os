import { Globe, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function SignUp1() {
  return (
    <div className="grid place-items-center px-6 py-14">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Create your account</CardTitle>
          <CardDescription>Start with a free system, upgrade any time.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Button variant="outline" className="w-full">
              <Mail size={16} strokeWidth={1.75} />
              Continue with Google
            </Button>
            <Button variant="outline" className="w-full">
              <Globe size={16} strokeWidth={1.75} />
              Continue with GitHub
            </Button>
          </div>
          <div className="flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="text-muted-foreground text-xs">or</span>
            <Separator className="flex-1" />
          </div>
          <Field>
            <FieldLabel htmlFor="signup1-email">Work email</FieldLabel>
            <Input id="signup1-email" type="email" placeholder="you@company.com" />
          </Field>
          <Field>
            <FieldLabel htmlFor="signup1-password">Password</FieldLabel>
            <Input id="signup1-password" type="password" placeholder="At least 8 characters" />
            <FieldDescription>By continuing you agree to our Terms and Privacy Policy.</FieldDescription>
          </Field>
          <Button className="w-full">Create account</Button>
        </CardContent>
      </Card>
    </div>
  );
}
