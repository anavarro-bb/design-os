import { Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function SignIn5() {
  return (
    <div className="grid place-items-center px-6 py-14">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Sign in with SSO</CardTitle>
          <CardDescription>Use your company&apos;s workspace domain.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Field>
            <FieldLabel htmlFor="signin5-domain">Workspace domain</FieldLabel>
            <Input id="signin5-domain" placeholder="acme.systems" />
          </Field>
          <Button className="w-full">
            <Building2 size={16} strokeWidth={1.75} />
            Continue with SSO
          </Button>
          <div className="flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="text-muted-foreground text-xs">or</span>
            <Separator className="flex-1" />
          </div>
          <Button variant="outline" className="w-full">
            Sign in with email instead
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
