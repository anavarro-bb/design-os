import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const PERKS = ["1 design system free, forever", "Upgrade any time", "No credit card to start"];

export default function SignUp4() {
  return (
    <div className="grid place-items-center px-6 py-14">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Start your free system</CardTitle>
          <CardDescription>Ready in under two minutes.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ul className="space-y-1.5 text-sm">
            {PERKS.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check size={14} strokeWidth={2} className="text-primary" />
                {p}
              </li>
            ))}
          </ul>
          <Field>
            <FieldLabel htmlFor="signup4-email">Work email</FieldLabel>
            <Input id="signup4-email" type="email" placeholder="you@company.com" />
          </Field>
          <Button className="w-full">Get started free</Button>
        </CardContent>
      </Card>
    </div>
  );
}
