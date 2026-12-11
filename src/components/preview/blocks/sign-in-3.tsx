import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function SignIn3() {
  return (
    <div className="grid place-items-center px-6 py-16">
      <div className="w-full max-w-xs text-center">
        <div className="bg-primary text-primary-foreground mx-auto grid size-8 place-items-center rounded-md text-sm font-semibold">
          A
        </div>
        <h1 className="mt-4 text-xl font-semibold tracking-tight">Sign in to Acme Systems</h1>
        <div className="mt-6 space-y-3 text-left">
          <Field>
            <FieldLabel htmlFor="signin3-email">Email</FieldLabel>
            <Input id="signin3-email" type="email" placeholder="you@example.com" />
          </Field>
          <Field>
            <FieldLabel htmlFor="signin3-password">Password</FieldLabel>
            <Input id="signin3-password" type="password" />
          </Field>
        </div>
        <Button className="mt-5 w-full">Sign in</Button>
        <p className="text-muted-foreground mt-4 text-sm">
          No account? <span className="text-foreground font-medium">Create one</span>
        </p>
      </div>
    </div>
  );
}
