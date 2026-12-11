import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function SignIn2() {
  return (
    <div className="grid min-h-[22rem] md:grid-cols-2">
      <div className="bg-muted hidden flex-col justify-between p-8 md:flex">
        <div className="bg-primary text-primary-foreground grid size-7 place-items-center rounded-md text-sm font-semibold">
          A
        </div>
        <div>
          <p className="text-lg font-medium tracking-tight">
            &ldquo;One system, every surface.&rdquo;
          </p>
          <p className="text-muted-foreground mt-2 text-sm">Mara Jensen, Design lead at Orbital</p>
        </div>
      </div>
      <div className="grid place-items-center p-8">
        <Card className="w-full max-w-sm border-0 shadow-none ring-0">
          <CardContent className="space-y-4 px-0">
            <div>
              <h1 className="text-xl font-semibold tracking-tight">Welcome back</h1>
              <p className="text-muted-foreground mt-1 text-sm">Sign in to your workspace.</p>
            </div>
            <Field>
              <FieldLabel htmlFor="signin2-email">Email</FieldLabel>
              <Input id="signin2-email" type="email" placeholder="you@company.com" />
            </Field>
            <Field>
              <FieldLabel htmlFor="signin2-password">Password</FieldLabel>
              <Input id="signin2-password" type="password" />
              <FieldDescription>Forgot your password? Reset it below.</FieldDescription>
            </Field>
            <Button className="w-full">Sign in</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
