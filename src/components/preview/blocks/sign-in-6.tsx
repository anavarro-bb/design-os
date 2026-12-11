import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const PERKS = ["Unlimited design systems", "Live Figma sync", "Priority support"];

export default function SignIn6() {
  return (
    <div className="grid min-h-[22rem] md:grid-cols-2">
      <div className="bg-muted hidden flex-col justify-between p-8 md:flex">
        <div className="bg-primary text-primary-foreground grid size-7 place-items-center rounded-md text-sm font-semibold">
          A
        </div>
        <ul className="space-y-2 text-sm">
          {PERKS.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <Check size={14} strokeWidth={2} className="text-primary" />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid place-items-center p-8">
        <div className="w-full max-w-sm space-y-4">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Welcome back</h1>
            <p className="text-muted-foreground mt-1 text-sm">Sign in to keep building Nova.</p>
          </div>
          <Field>
            <FieldLabel htmlFor="signin6-email">Email</FieldLabel>
            <Input id="signin6-email" type="email" placeholder="you@company.com" />
          </Field>
          <Field>
            <FieldLabel htmlFor="signin6-password">Password</FieldLabel>
            <Input id="signin6-password" type="password" />
          </Field>
          <Button className="w-full">Sign in</Button>
        </div>
      </div>
    </div>
  );
}
